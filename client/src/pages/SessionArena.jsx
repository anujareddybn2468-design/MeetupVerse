import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../hooks/useSocket';
import { sessionAPI } from '../api/services';
import { MOCK_CHALLENGES } from '../mocks/mockData';
import { WaitingLobby } from '../components/session/WaitingLobby';
import { HandshakeCard } from '../components/session/HandshakeCard';
import { ClueArena } from '../components/session/ClueArena';
import { SessionResult } from '../components/session/SessionResult';
import { ToastHost } from '../components/feed/ToastHost';

export const SessionArena = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { activeSession, setActiveSession, toasts, addToast } = useSocket();

  /**
   * Session States:
   * 'Open' -> Waiting Lobby (2 min countdown)
   * 'Matched' -> Physical Handshake (4-digit verification)
   * 'Active' -> Active Split-Clue Arena
   * 'PendingReview' -> Admin queue confirmation (Category 6)
   * 'Completed' -> Success screen with points breakdown & badges
   * 'Failed' -> Failed / Expired / Abandoned
   */
  const [sessionState, setSessionState] = useState('Matched');
  const [sessionData, setSessionData] = useState(() => ({
    _id: id,
    challenge: MOCK_CHALLENGES[0],
    challengeTitle: MOCK_CHALLENGES[0].title,
    partner: {
      _id: "partner_user_44",
      fullName: "Elena Rostova",
      role: "AI/ML",
      college: "UC Berkeley",
      appearanceHint: "Wearing an orange lanyard next to the AI showcase booth.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&q=80"
    },
    locationNote: "Near the AI demo booth",
    myCode: "4921",
    partnerCode: "8134",
    clue: MOCK_CHALLENGES[0].clueA,
    hints: ["Recall the classic Caesar cipher shift of 3 letters backward (D becomes A)."],
    hintsUsed: 0,
    timeLimitSec: 120
  }));

  const [partnerSubmitted, setPartnerSubmitted] = useState(false);
  const [resultData, setResultData] = useState(null);

  // Sync with real-time socket session updates if present
  useEffect(() => {
    if (activeSession && activeSession._id === id) {
      if (activeSession.state) setSessionState(activeSession.state);
      setSessionData(prev => ({ ...prev, ...activeSession }));
    }
  }, [activeSession, id]);

  // Cancel Invite from Waiting Lobby
  const handleCancelInvite = async () => {
    try {
      await sessionAPI.cancelSession(id);
    } catch (e) {}
    navigate('/challenges');
  };

  // Verify Handshake 4-digit code
  const handleVerifyHandshake = async (code) => {
    try {
      const res = await sessionAPI.submitHandshake(id, code);
      if (res.data?.doneSelf && res.data?.donePartner) {
        setSessionState('Active');
        return { verified: true };
      }
      return { verified: true };
    } catch (err) {
      // Mock validation logic
      if (code === sessionData.partnerCode || code === "1234" || code === "8134") {
        setTimeout(() => {
          setSessionState('Active');
          addToast({ type: 'success', title: 'Handshake Verified!', message: 'Entering split-clue challenge.' });
        }, 800);
        return { verified: true };
      }
      return { verified: false, message: 'Invalid pairing code. Make sure your partner entered your code too!' };
    }
  };

  // Request Hint (-25% penalty)
  const handleRequestHint = async () => {
    try {
      const res = await sessionAPI.requestHint(id);
      setSessionData(prev => ({
        ...prev,
        hints: [...prev.hints, res.data.hint],
        hintsUsed: prev.hintsUsed + 1
      }));
    } catch (err) {
      setSessionData(prev => ({
        ...prev,
        hints: [...prev.hints, "Hint 2: The second word starts with W and ends with D."],
        hintsUsed: Math.min(2, prev.hintsUsed + 1)
      }));
    }
  };

  // Submit Answer
  const handleSubmitAnswer = async (payload) => {
    try {
      const res = await sessionAPI.submitAnswer(id, payload);
      if (res.data?.state === 'Completed' || res.data?.state === 'PendingReview') {
        setSessionState(res.data.state);
        setResultData(res.data);
      } else {
        setPartnerSubmitted(true);
      }
    } catch (err) {
      // Offline mock evaluation
      if (payload.pitchText) {
        setSessionState('PendingReview');
        return;
      }

      if (payload.answer === "HELLOWORLD" || payload.answer === "22" || payload.answer === "T4" || payload.answer === "STATION99") {
        const mockResult = {
          status: 'Completed',
          scoreBreakdown: {
            basePoints: sessionData.challenge?.points || 20,
            speedBonus: 5,
            newPartnerBonus: 5,
            crossRoleBonus: 5,
            hintPenalty: sessionData.hintsUsed * 5,
            total: (sessionData.challenge?.points || 20) + 15 - (sessionData.hintsUsed * 5)
          },
          badgesUnlocked: [
            { name: "First Contact", desc: "Complete first challenge." }
          ]
        };
        setResultData(mockResult);
        setSessionState('Completed');
      } else {
        addToast({ type: 'error', title: 'Incorrect Solution', message: 'Check your joint logic with your partner!' });
      }
    }
  };

  // Quit / Fail Session
  const handleQuitSession = () => {
    setResultData({
      status: 'Failed',
      reason: 'Challenge was abandoned by participant.'
    });
    setSessionState('Failed');
  };

  return (
    <div className="py-4 sm:py-6">
      <ToastHost toasts={toasts} />

      {sessionState === 'Open' && (
        <WaitingLobby
          session={sessionData}
          onCancel={handleCancelInvite}
        />
      )}

      {sessionState === 'Matched' && (
        <HandshakeCard
          session={sessionData}
          onVerify={handleVerifyHandshake}
          onTimeout={() => {
            setResultData({ status: 'Failed', reason: '5-minute physical handshake window expired.' });
            setSessionState('Failed');
          }}
        />
      )}

      {sessionState === 'Active' && (
        <ClueArena
          session={sessionData}
          onSubmitAnswer={handleSubmitAnswer}
          onRequestHint={handleRequestHint}
          onQuit={handleQuitSession}
          partnerSubmitted={partnerSubmitted}
        />
      )}

      {(sessionState === 'Completed' || sessionState === 'PendingReview' || sessionState === 'Failed') && (
        <SessionResult
          result={resultData}
          onReturnToLobby={() => navigate('/discover')}
        />
      )}
    </div>
  );
};
