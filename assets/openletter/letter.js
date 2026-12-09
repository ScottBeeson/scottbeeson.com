'use strict';

(() => {
  const tabs = [...document.querySelectorAll('[data-step]')];
  const panel = document.getElementById('journey-panel');
  const workspace = document.getElementById('workspace-content');
  const initialContent = workspace.innerHTML;
  const action = document.getElementById('scene-action');
  const replay = document.getElementById('replay');
  const status = document.getElementById('demo-status');
  let currentStep = 0;
  let followedUp = false;
  const scenes = [
    { time: 'Monday, 9:00 AM', title: '“Help me find our next car.”', copy: 'I give my assistant a task. It uses our saved priorities and starts a focused conversation in the right project.', action: 'Delegate the research', caption: 'The task, context, and conversation start together.' },
    { time: 'Tuesday, 8:30 AM', title: '“Where did we get to?”', copy: 'I come back to the project. The shortlist, the reasoning, and the decision waiting on me are already here.', action: 'Open the conversation', caption: 'I can see what changed and what needs me, without asking for a status report.' },
    { time: 'Tuesday, 8:32 AM', title: '“Let’s take this further.”', copy: 'I open the same conversation and ask a follow-up. Our priorities and the work so far come with us.', action: 'Try a follow-up', caption: 'I take over in the same conversation, with the context intact.' }
  ];
  const returnContent = `
    <div class="return-summary"><strong>Three options. Two worth a closer look.</strong><span>Updated today</span></div>
    <div class="comparison" aria-label="Illustrative shortlist of fictional cars">
      <div class="car-option preferred"><div class="car-silhouette" aria-hidden="true"></div><h5>Cedar Hatch</h5><p>Easy everyday driving</p><span class="car-tag">Lower running costs</span></div>
      <div class="car-option preferred"><div class="car-silhouette" aria-hidden="true"></div><h5>Vista Wagon</h5><p>More room for everyone</p><span class="car-tag">Best family fit</span></div>
      <div class="car-option"><div class="car-silhouette" aria-hidden="true"></div><h5>Atlas Compact</h5><p>A smaller alternative</p><span class="car-tag">Less luggage space</span></div>
    </div>
    <div class="decision-note"><strong>Waiting on you</strong>More space or lower running costs? That choice will help narrow the shortlist.</div>
    <div class="project-bottom"><span>Conversation: Finding the shortlist</span><span>Priorities + comparison + research</span></div>`;
  const continueContent = `
    <div class="conversation-heading"><strong>Finding the shortlist</strong><span>Same conversation</span></div>
    <div class="demo-message user-message"><span class="message-name">You · Monday</span><p>Find three options that fit our priorities. Keep the comparison in this project.</p></div>
    <div class="demo-message assistant-message"><span class="message-name">Assistant · Today</span><p>Cedar and Vista are the strongest fits. Cedar favors running costs; Vista gives the family more room. The comparison is saved here.</p></div>
    <button type="button" class="followup-button" id="followup">Compare the two finalists’ running costs</button>
    <div id="followup-result"></div>
    <p class="thread-retained">This conversation belongs to Choosing our next car.</p>`;

  function followUp() {
    if (followedUp) return;
    followedUp = true;
    document.getElementById('followup-result').innerHTML = `<div class="followup-result"><div class="demo-message user-message"><span class="message-name">You · Just now</span><p>Compare the two finalists’ running costs.</p></div><div class="demo-message assistant-message"><span class="message-name">Assistant</span><p>I’ll compare fuel, insurance, and maintenance for Cedar and Vista using the same annual mileage, and add the results to this comparison.</p></div></div>`;
    const followup = document.getElementById('followup');
    const moveFocus = document.activeElement === followup;
    followup.textContent = 'Follow-up added to this conversation';
    followup.disabled = true;
    action.textContent = 'Explore it again';
    if (moveFocus) action.focus({ preventScroll: true });
    document.getElementById('concept-caption').textContent = 'No copying, no new chat, no retelling the story. The work continues here.';
    status.textContent = 'Illustrative follow-up added. The assistant will continue the comparison in the same conversation.';
  }

  function renderStep(index, announce = true) {
    currentStep = index;
    followedUp = false;
    const scene = scenes[index];
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tabs[index].id);
    document.getElementById('scene-time').textContent = scene.time;
    document.getElementById('scene-title').textContent = scene.title;
    document.getElementById('scene-copy').textContent = scene.copy;
    document.getElementById('concept-caption').textContent = scene.caption;
    action.textContent = scene.action;
    workspace.innerHTML = index === 0 ? initialContent : index === 1 ? returnContent : continueContent;
    if (index === 2) document.getElementById('followup').addEventListener('click', followUp);
    replay.hidden = index === 0;
    panel.dataset.motion = 'false';
    requestAnimationFrame(() => { panel.dataset.motion = 'true'; });
    if (announce) status.textContent = `${tabs[index].textContent.trim()}. ${scene.copy}`;
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => renderStep(index));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      renderStep(next);
      tabs[next].focus();
    });
  });
  action.addEventListener('click', () => {
    if (currentStep < 2) renderStep(currentStep + 1);
    else if (!followedUp) followUp();
    else renderStep(0);
  });
  replay.addEventListener('click', () => {
    renderStep(0);
    tabs[0].focus({ preventScroll: true });
  });
  document.querySelector('.journey-tabs').hidden = false;
  action.hidden = false;

  const dialog = document.getElementById('share-dialog');
  const shareStatus = document.getElementById('share-status');
  const copyButton = document.getElementById('copy-link');
  const url = document.getElementById('share-url');
  let shareOpener;
  document.querySelectorAll('[data-share]').forEach(button => {
    button.hidden = false;
    button.addEventListener('click', () => {
      shareOpener = button;
      copyButton.textContent = 'Copy link';
      shareStatus.textContent = '';
      dialog.showModal();
      document.getElementById('close-share').focus();
    });
  });
  document.getElementById('close-share').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const controls = [...dialog.querySelectorAll('button:not(:disabled), input, a[href]')];
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  dialog.addEventListener('close', () => shareOpener?.focus({ preventScroll: true }));
  dialog.addEventListener('click', event => {
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
  });
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(url.value);
      copyButton.textContent = 'Copied';
      shareStatus.textContent = 'Link copied. Thanks for sharing the idea.';
    } catch {
      url.focus();
      url.select();
      shareStatus.textContent = 'Copy the selected link with your device’s copy command.';
    }
  });
})();
