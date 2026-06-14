/* ══════════════════════════════════════════
   LIFE.CHURCH AI TRAINING · SCRIPT.JS
   Handles: copy prompts, do/not tabs, quiz, scroll reveal, year
   ══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── SET YEAR ──
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();


  // ── COPY PROMPT BUTTONS ──
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.prompt-card');
      const prompt = card.dataset.prompt;
      const badge = card.querySelector('.copied-badge');

      navigator.clipboard.writeText(prompt).then(() => {
        badge.classList.add('show');
        btn.textContent = 'Copied ✓';
        btn.style.background = 'var(--sage)';
        setTimeout(() => {
          badge.classList.remove('show');
          btn.textContent = 'Copy Prompt';
          btn.style.background = '';
        }, 2200);
      }).catch(() => {
        // Fallback for older browsers
        const ta = document.createElement('textarea');
        ta.value = prompt;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        badge.classList.add('show');
        btn.textContent = 'Copied ✓';
        setTimeout(() => {
          badge.classList.remove('show');
          btn.textContent = 'Copy Prompt';
        }, 2200);
      });
    });
  });


  // ── DO THIS / NOT THAT TABS ──
  const tabs = document.querySelectorAll('.dnt-tab');
  const panels = document.querySelectorAll('.dnt-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const target = document.getElementById('panel-' + tab.dataset.panel);
      if (target) target.classList.add('active');
    });
  });


  // ── BUILT-IN QUIZ ──
  const totalQuestions = 5;
  let currentQuestion = 1;
  let answeredCorrectly = 0;

  const feedbackMessages = {
    1: {
      correct: '✅ Exactly right! The AI is a conversational tool — you type, it responds.',
      wrong:   '❌ Not quite. The AI responds to what you type; it doesn\'t act on its own or pull in live data automatically.'
    },
    2: {
      correct: '✅ Spot on! Specific prompts with audience, purpose, and tone get the best results.',
      wrong:   '❌ Not this one. Vague prompts give vague answers — the more context you provide, the better the output.'
    },
    3: {
      correct: '✅ Correct. Personal presence comes first; the AI can support the follow-up, not replace the relationship.',
      wrong:   '❌ Not quite. Crisis care calls for human presence and judgment — the AI can help with follow-up communications afterward.'
    },
    4: {
      correct: '✅ Right! Just tell it what to change. A quick follow-up message is all it takes.',
      wrong:   '❌ Remember: the AI can revise on request. Try saying "Make it warmer" or "Shorter, please" before starting over.'
    },
    5: {
      correct: '✅ Always review before sending. Your name goes on it — make sure it sounds like you.',
      wrong:   '❌ Not this one. Always read the AI\'s draft carefully. It\'s a starting point, not a finished product.'
    }
  };

  function updateProgress(questionNum) {
    const fill = document.getElementById('progress-fill');
    const label = document.getElementById('progress-label');
    if (fill) fill.style.width = ((questionNum - 1) / totalQuestions * 100) + '%';
    if (label) label.textContent = `Question ${questionNum} of ${totalQuestions}`;
  }

  updateProgress(1);

  document.querySelectorAll('.q-option').forEach(option => {
    option.addEventListener('click', () => {
      const qNum = parseInt(option.dataset.q);
      const questionEl = document.getElementById('q' + qNum);
      const feedbackEl = document.getElementById('feedback-' + qNum);
      const allOptions = questionEl.querySelectorAll('.q-option');
      const isCorrect = option.dataset.correct === 'true';

      allOptions.forEach(o => {
        o.disabled = true;
        if (o.dataset.correct === 'true') o.classList.add('correct');
      });

      if (!isCorrect) {
        option.classList.add('wrong');
        feedbackEl.textContent = feedbackMessages[qNum].wrong;
        feedbackEl.style.color = '#c0392b';
      } else {
        answeredCorrectly++;
        feedbackEl.textContent = feedbackMessages[qNum].correct;
        feedbackEl.style.color = 'var(--sage)';
      }

      if (currentQuestion < totalQuestions) {
        setTimeout(() => {
          questionEl.classList.remove('active');
          currentQuestion++;
          updateProgress(currentQuestion);
          const nextQ = document.getElementById('q' + currentQuestion);
          if (nextQ) nextQ.classList.add('active');
        }, 1700);
      } else {
        setTimeout(() => {
          questionEl.classList.remove('active');
          const fill = document.getElementById('progress-fill');
          if (fill) fill.style.width = '100%';
          const label = document.getElementById('progress-label');
          if (label) label.textContent = 'Complete!';

          const result = document.getElementById('quiz-result');
          const heading = document.getElementById('result-heading');
          const message = document.getElementById('result-message');
          result.classList.remove('hidden');

          if (answeredCorrectly === 5) {
            result.querySelector('.result-icon').textContent = '🌟';
            heading.textContent = 'Perfect Score — You\'re Ready!';
            message.textContent = 'Outstanding! You\'ve got a strong grasp of how to use the AI assistant well. Go give it a try.';
          } else if (answeredCorrectly >= 3) {
            result.querySelector('.result-icon').textContent = '🎉';
            heading.textContent = 'You\'re Ready to Go!';
            message.textContent = `You got ${answeredCorrectly} out of 5 — great work. Open the AI assistant and try your first prompt today.`;
          } else {
            result.querySelector('.result-icon').textContent = '📖';
            heading.textContent = 'Worth a Quick Re-read';
            message.textContent = `You got ${answeredCorrectly} out of 5. Review sections 03 and 04 above, then try the quiz again.`;
          }
        }, 1700);
      }
    });
  });

  // Retry button
  const retryBtn = document.getElementById('retry-btn');
  if (retryBtn) {
    retryBtn.addEventListener('click', () => {
      currentQuestion = 1;
      answeredCorrectly = 0;

      document.querySelectorAll('.quiz-question').forEach(q => {
        q.classList.remove('active');
        q.querySelectorAll('.q-option').forEach(o => {
          o.disabled = false;
          o.classList.remove('correct', 'wrong');
        });
        const fb = q.querySelector('.q-feedback');
        if (fb) { fb.textContent = ''; }
      });

      document.getElementById('quiz-result').classList.add('hidden');
      updateProgress(1);
      document.getElementById('q1').classList.add('active');
    });
  }


  // ── SCROLL REVEAL ──
  const revealTargets = document.querySelectorAll('.section, .card, .prompt-card, .wise-col, .tip-formula');

  revealTargets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  revealTargets.forEach(el => observer.observe(el));


  // ── SMOOTH SCROLL FOR IN-PAGE ANCHOR ──
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
