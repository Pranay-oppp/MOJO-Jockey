const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const agents = [
  { id: 'researcher', name: 'Researcher', avatar: '🔍', color: 'researcher' },
  { id: 'architect', name: 'Architect', avatar: '🏗️', color: 'architect' },
  { id: 'creator', name: 'Creator', avatar: '✍️', color: 'creator' },
  { id: 'critic', name: 'Critic', avatar: '⚖️', color: 'critic' },
];

export async function* runOrchestration(goal) {
  // Step 1: Research
  yield { type: 'agent_start', id: 'researcher', text: 'Analyzing market data and relevant case studies...' };
  await sleep(2000);
  yield { type: 'log', id: 'researcher', text: `Found 12 relevant sources for "${goal}". Extracting key trends...` };
  await sleep(1500);
  yield { type: 'agent_stop', id: 'researcher', data: 'RESEARCH_DONE' };
  yield { type: 'update_mojo', value: 2.5 };

  // Step 2: Architect
  yield { type: 'agent_start', id: 'architect', text: 'Designing strategic framework and information hierarchy...' };
  await sleep(2500);
  yield { type: 'log', id: 'architect', text: 'Framework established: SWOT + Blue Ocean Strategy implementation.' };
  await sleep(1000);
  yield { type: 'agent_stop', id: 'architect', data: 'ARCHITECT_DONE' };
  yield { type: 'update_mojo', value: 5.8 };

  // Step 3: Creator
  yield { type: 'agent_start', id: 'creator', text: 'Generating high-fidelity content and executive summary...' };
  await sleep(3000);
  yield { type: 'log', id: 'creator', text: 'Drafting 1,200 words of analyzed strategy and action items.' };
  await sleep(1500);
  yield { type: 'agent_stop', id: 'creator', data: 'CREATOR_DONE' };
  yield { type: 'update_mojo', value: 12.4 };

  // Step 4: Critic
  yield { type: 'agent_start', id: 'critic', text: 'Vetting for accuracy, conciseness, and "MoJo" impact...' };
  await sleep(2000);
  yield { type: 'log', id: 'critic', text: 'Refining tone for executive-level impact. Removing 15% redundancy.' };
  await sleep(1000);
  yield { type: 'agent_stop', id: 'critic', data: 'CRITIC_DONE' };
  yield { type: 'update_mojo', value: 18.2 };

  // Final Result
  yield { 
    type: 'final_output', 
    text: `# Executive Strategy Memo: ${goal}\n\n## 1. Executive Summary\nOur autonomous research identifies a major gap in the market...` 
  };
}
