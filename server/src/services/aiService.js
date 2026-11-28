/**
 * Google Gemini AI Integration with Heuristic Fallback
 * Generates match scores (0-100), personalized reasons (<30 words), and 2 targeted icebreakers
 */
export async function generateAIMatches(currentUser, candidates) {
  const geminiApiKey = process.env.GEMINI_API_KEY;

  // If Gemini API Key is configured, attempt LLM matching
  if (geminiApiKey) {
    try {
      const prompt = `You are the AI Networking Engine for MeetupVerse, a gamified tech meetup app.
Current User:
Name: ${currentUser.fullName}
Role: ${currentUser.role}
Strongest Skill: ${currentUser.strongestSkill}
Skills: ${JSON.stringify(currentUser.skills)}
Interests: ${JSON.stringify(currentUser.interests)}

Candidates:
${JSON.stringify(candidates.map(c => ({
  id: c._id,
  name: c.fullName,
  role: c.role,
  strongestSkill: c.strongestSkill,
  skills: c.skills,
  interests: c.interests
})))}

Generate JSON array for the top 5 matches with this exact schema:
[
  {
    "candidateId": "...",
    "score": 95,
    "reason": "Complementary synergy reason under 30 words",
    "icebreakers": ["Icebreaker question 1", "Icebreaker question 2"]
  }
]
Return ONLY JSON without markdown.`;

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      });

      const data = await response.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (rawText) {
        const cleaned = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
        const parsed = JSON.parse(cleaned);

        return parsed.map(item => {
          const candidate = candidates.find(c => c._id === item.candidateId);
          if (!candidate) return null;
          return {
            candidate: sanitizePublicUser(candidate),
            score: Math.min(100, Math.max(0, item.score)),
            reason: item.reason,
            icebreakers: item.icebreakers
          };
        }).filter(Boolean);
      }
    } catch (err) {
      console.warn("Gemini API call failed, falling back to heuristic matchmaking:", err.message);
    }
  }

  // Fallback Rule-Based Heuristic Matching (Guaranteed Resilience)
  return fallbackHeuristicMatches(currentUser, candidates);
}

function fallbackHeuristicMatches(currentUser, candidates) {
  return candidates.map(candidate => {
    let score = 50;

    // Cross-role bonus (Frontend + Backend, AI + Fullstack)
    if (currentUser.role !== candidate.role) {
      score += 25;
    }

    // Shared interests bonus
    const sharedInterests = (currentUser.interests || []).filter(i => (candidate.interests || []).includes(i));
    score += sharedInterests.length * 8;

    score = Math.min(98, Math.max(65, score));

    // Dynamic reason template (< 30 words)
    const reason = currentUser.role !== candidate.role
      ? `Cross-stack synergy: ${candidate.fullName}'s ${candidate.strongestSkill} depth and your ${currentUser.strongestSkill} frontend expertise make an ideal pairing.`
      : `Peer collaboration: Both exploring cutting-edge ${candidate.strongestSkill} architectures with shared interest in ${candidate.interests?.[0] || 'emerging tech'}.`;

    // Dynamic icebreakers
    const icebreakers = [
      `What is the most interesting project you have built using ${candidate.strongestSkill}?`,
      `How are you planning to incorporate AI into your current developer workflow?`
    ];

    return {
      candidate: sanitizePublicUser(candidate),
      score,
      reason,
      icebreakers
    };
  }).sort((a, b) => b.score - a.score).slice(0, 5);
}

export function sanitizePublicUser(user) {
  if (!user) return null;
  return {
    _id: user._id,
    fullName: user.fullName,
    role: user.role,
    college: user.college,
    department: user.department,
    avatar: user.avatar,
    skills: user.skills,
    strongestSkill: user.strongestSkill,
    interests: user.interests,
    lookingFor: user.lookingFor,
    appearanceHint: user.appearanceHint,
    funFact: user.funFact,
    projects: user.projects,
    points: user.points,
    level: user.level,
    levelTitle: user.levelTitle,
    badges: user.badges
    // Never expose email, mobile number, or passwordHash
  };
}
