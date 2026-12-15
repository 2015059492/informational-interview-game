// EDITABLE GAME COPY — change text in quotes; keep punctuation, points, and choice keys intact.
// Intro text
const introCopy = "Explore career possibilities and build professional connections. In this learning game, you will practice the full informational interview journey.";

// Nine questions, answer options, scoring, and feedback.
const stages = [
{
 station:"Network Board",
 kicker:"Network Board • 1 of 2",
 title:"Who should you contact?",
 prompt:"You are exploring a career field and want to learn from someone already working in it. Three possible contacts appear in your network.",
 visual:`<div class="profile"><div class="avatar">AJ</div><h3>Alex Johnson</h3><p><b>Professional in your field of interest</b><br><span class="small">Alumni • 2nd-degree connection • Relevant experience</span></p></div>
 <div style="height:12px"></div>
 <div class="profile"><div class="avatar" style="background:var(--lav)">SM</div><h3>Sam Morgan</h3><p><b>Senior executive</b><br><span class="small">No shared connection • Different field</span></p></div>`,
 choices:[
  ["Send the same message to both and see who answers first.",0,"bad","Too transactional.","A smaller number of thoughtful, relevant contacts is usually stronger than generic outreach."],
  ["Sam — the most senior person, even though the work is unrelated.",8,"mid","Possible, but weakly targeted.","Status matters less than relevance. Informational interviews work best when the person can speak directly to what you want to explore."],
  ["Alex — the alum working in the field you want to learn about.",20,"good","Strong choice.","Relevance and a shared connection make the conversation easier to personalize and more useful."]
 ]
},
{
 station:"Network Board",
 kicker:"Network Board • 2 of 2",
 title:"What message would you send Alex?",
 prompt:"Your outreach should be brief, personalized, and clear about what you are asking for.",
 visual:`<div class="window"><div class="windowbar"><i class="dot"></i><i class="dot"></i><i class="dot"></i></div><div class="windowbody">
 <b>New message</b><p class="small">To: Alex Johnson</p><div class="msg them">You share a university connection and Alex works in the field you are exploring.</div></div></div>`,
 choices:[
  ["Hello. I would like to connect and discuss opportunities. When are you free?",8,"mid","Too vague.","The message is polite, but personalization and a clear time request make it easier for the person to say yes."],
  ["Hi Alex! I’m exploring this career field and noticed we share a university connection. I’d love to learn about your path into the work. Would you be open to a 15–20 minute conversation sometime in the next two weeks?",20,"good","Exactly the right ask.","You gave context, showed why you chose this person, and requested a short conversation rather than a job."],
  ["Hi Alex. I’m looking for work. Are there any openings on your team?",0,"bad","That changes the purpose.","An informational interview is primarily for learning and relationship-building, not asking a new contact for a job."]
 ]
},
{
 station:"Prep Desk",
 kicker:"Prep Desk • 1 of 1",
 title:"You have 10 minutes before the chat. What do you do?",
 prompt:"Choose the preparation that will give you the best conversation.",
 visual:`<div class="notes"><div class="note">Research Alex’s role + organization</div><div class="note">Prepare 4–5 open questions</div><div class="note" style="background:#fff4c2">Memorize your résumé</div><div class="note" style="background:#e3f2fb">Know what you want to learn</div></div>`,
 choices:[
  ["Review Alex’s background, learn a little about the organization, and prepare 4–5 open-ended questions.",20,"good","Prepared, not scripted.","Research prevents you from asking questions you could answer online and leaves more time for insight and experience."],
  ["Do no preparation so the conversation feels natural.",0,"bad","Natural does not mean unprepared.","A small amount of research helps you ask better questions and shows respect for the other person’s time."],
  ["Prepare a two-minute pitch about yourself and plan to walk Alex through your résumé.",8,"mid","Too much focus on you.","A short introduction is useful, but the professional should do much of the talking in an informational interview."]
 ]
},
{
 station:"Coffee Bar",
 kicker:"Coffee Bar • 1 of 5",
 title:"The coffee chat begins. Which opening question works best?",
 prompt:"Alex says, “Happy to chat. What would you like to know?”",
 visual:`<div class="window"><div class="windowbar"><i class="dot"></i><i class="dot"></i><i class="dot"></i></div><div class="windowbody">
 <div class="msg them"><b>Alex</b><br>Happy to chat. What would you like to know?</div>
 <div class="msg"><b>You</b><br>...</div></div></div>`,
 choices:[
  ["What is the salary for your job?",8,"mid","Useful later, but abrupt as an opener.","Compensation can be part of career research, but starting with the person’s path and experience usually creates a stronger conversation."],
  ["Can you refer me for a job at your organization?",0,"bad","Too soon and too direct.","A first informational conversation should not put the person under pressure to provide a referral."],
  ["Could you tell me about your path into this field and what helped you most when you were starting out?",20,"good","Great opening question.","It is open-ended, experience-based, and invites a story instead of a yes/no response."]
 ]
},
{
 station:"Coffee Bar",
 kicker:"Coffee Bar • 2 of 5",
 title:"Alex mentions a surprising career change. What do you do?",
 prompt:"They explain that they did not begin in this field and changed direction after discovering an interest through a project.",
 visual:`<div class="window"><div class="windowbar"><i class="dot"></i><i class="dot"></i><i class="dot"></i></div><div class="windowbody">
 <div class="msg them"><b>Alex</b><br>I actually didn’t start in this field. I changed career directions after discovering that I really enjoyed the kind of work I was doing on one project.</div>
 <div class="msg"><b>You</b><br>...</div></div></div>`,
 choices:[
  ["Say “That’s interesting,” then immediately read your next prepared question.",8,"mid","Prepared, but not responsive.","Your question list is a guide, not a script. Follow-ups show that you are actually listening."],
  ["Ask a follow-up: “What skills from your previous experience transferred most strongly into your current role?”",20,"good","That is active listening.","The best informational interviews are conversations. Following an interesting thread often produces more insight than racing through a list."],
  ["Interrupt to explain your own background in detail.",0,"bad","The balance shifted.","Brief connections are fine, but dominating the conversation reduces your opportunity to learn from the person you contacted."]
 ]
},
{
 station:"Coffee Bar",
 kicker:"Coffee Bar • 3 of 5",
 title:"Alex asks, “Tell me a little about you.” What is your best response?",
 prompt:"You want to answer professionally without taking over the whole conversation.",
 visual:`<div class="window"><div class="windowbar"><i class="dot"></i><i class="dot"></i><i class="dot"></i></div><div class="windowbody">
 <div class="msg them"><b>Alex</b><br>Tell me a little about you and what draws you to this field.</div>
 <div class="msg"><b>You</b><br>...</div></div></div>`,
 choices:[
  ["Give a brief summary of your background, explain your interest in the field, and connect it back to why you wanted to learn from Alex.",20,"good","Excellent balance.","A short, relevant self-introduction helps the conversation feel mutual without shifting the focus away from learning."],
  ["Talk for several minutes about every internship, class, and accomplishment you have had.",0,"bad","Too much detail too soon.","In an informational interview, your self-introduction should be concise and relevant."],
  ["Say almost nothing because the conversation should only be about Alex.",8,"mid","Too little context.","The professional also needs enough context to tailor their advice to your interests."]
 ]
},
{
 station:"Coffee Bar",
 kicker:"Coffee Bar • 4 of 5",
 title:"You want to understand the field realistically. Which question is strongest?",
 prompt:"The conversation is going well, and you want insight beyond the surface.",
 visual:`<div class="window"><div class="windowbar"><i class="dot"></i><i class="dot"></i><i class="dot"></i></div><div class="windowbody">
 <div class="msg them"><b>Alex</b><br>What else would be helpful for you to know?</div>
 <div class="msg"><b>You</b><br>...</div></div></div>`,
 choices:[
  ["What do people usually misunderstand about this field, and what should someone entering it be ready for?",20,"good","Insightful question.","This invites honest, experience-based advice and helps you understand both opportunities and challenges."],
  ["Do you think I would definitely like this field?",8,"mid","Interesting, but too broad.","You will usually learn more from concrete questions about the work than from asking someone to predict your fit."],
  ["Is your job easy most days?",0,"bad","Too shallow.","The question does not encourage the kind of thoughtful, nuanced answer you want from an informational interview."]
 ]
},
{
 station:"Coffee Bar",
 kicker:"Coffee Bar • 5 of 5",
 title:"The 20 minutes are almost up. What is your best move?",
 prompt:"Alex has answered your questions and the scheduled time is ending.",
 visual:`<div class="window"><div class="windowbar"><i class="dot"></i><i class="dot"></i><i class="dot"></i></div><div class="windowbody">
 <div class="msg them"><b>Alex</b><br>I hope this was useful!</div>
 <div class="msg"><b>You</b><br>...</div></div></div>`,
 choices:[
  ["Keep talking until Alex says they have to leave, then say a quick thanks.",8,"mid","You missed a relationship signal.","Respecting time and closing intentionally matter just as much as asking good questions."],
  ["End by asking again whether Alex can get you a job.",0,"bad","That weakens the relationship.","The strongest outcome is insight and a genuine connection. Opportunities may emerge later, but they should not be forced."],
  ["Thank Alex, respect the time, ask if there is anyone else they recommend you learn from, and mention that you will follow up with a thank-you note.",20,"good","Excellent close.","You protected the relationship, respected the agreed time, and created a natural path for expanding your network."]
 ]
},
{
 station:"Follow-Up Inbox",
 kicker:"Follow-Up Inbox • 1 of 1",
 title:"Which thank-you note should you send?",
 prompt:"A good thank-you message should be brief, specific, and appreciative.",
 visual:`<div class="window"><div class="windowbar"><i class="dot"></i><i class="dot"></i><i class="dot"></i></div><div class="windowbody">
 <b>Draft thank-you message</b>
 <div class="msg them">You learned about Alex’s path, transferable skills, and one realistic challenge in the field.</div></div></div>`,
 choices:[
  ["Thanks for the chat. Let me know if there are job openings. — Student",0,"bad","Too transactional.","This follow-up centers your needs rather than appreciation and learning."],
  ["Thank you for taking the time to speak with me today. I especially appreciated your advice about transferable skills and your honesty about what people often misunderstand about the field. Our conversation helped me think more clearly about my next steps.",20,"good","Strong follow-up.","It is specific, genuine, and shows that you listened carefully during the conversation."],
  ["Thank you so much for your time today. I really enjoyed meeting you.",8,"mid","Polite but generic.","It is courteous, but adding one specific takeaway makes the message more memorable and professional."]
 ]
}
];

// Station arrival messages
const stationMeta=[
 {icon:"🔎",name:"Network Board",desc:"Choose a relevant professional and make a thoughtful outreach request."},
 {icon:"🗒",name:"Prep Desk",desc:"Research the person and prepare strong open-ended questions."},
 {icon:"☕",name:"Coffee Bar",desc:"This is the heart of the game — listen, respond, and practice the real conversation."},
 {icon:"✉",name:"Follow-Up Inbox",desc:"Send a specific, professional thank-you message."}
];

// Final summary messages and takeaways
const resultCopy = [
  {
    "title": "Networking Pro",
    "text": "You handled the coffee chat like a strong emerging professional: targeted outreach, thoughtful preparation, active listening, realistic career questions, and a polished follow-up."
  },
  {
    "title": "Strong Start",
    "text": "You understand the purpose of an informational interview, with a few moments where your questions or follow-up could be more curious, specific, or relationship-focused."
  },
  {
    "title": "Keep Practicing",
    "text": "You completed the challenge, but some choices made the interaction feel more like a job request than a learning conversation. Focus on curiosity, preparation, and respectful follow-up."
  }
];

const recapItems = [
   ['Choose relevance over prestige','The best contact is usually someone whose work actually connects to your interest.'],
   ['Prepare questions, not a speech','Research a little, then let the conversation breathe.'],
   ['Show active listening','The strongest follow-up questions grow naturally from what the person just shared.'],
   ['Ask for insight, not a job','Informational interviews are for learning and relationship-building.'],
   ['Close and follow up well','Respect time, thank the person, and send a brief specific note afterward.']
 ];
