import React, { useState, useEffect } from 'react';
import { runOrchestration, agents as agentConfigs } from './lib/orchestrator';
import './App.css';

function App() {
  const [goal, setGoal] = useState('');
  const [isOrchestrating, setIsOrchestrating] = useState(false);
  const [mojoScore, setMojoScore] = useState(0);
  const [logs, setLogs] = useState([]);
  const [finalOutput, setFinalOutput] = useState(null);
  const [activeAgents, setActiveAgents] = useState(
    agentConfigs.map(a => ({ ...a, status: 'idle' }))
  );

  const addLog = (type, text, sender) => {
    setLogs(prev => [...prev, { 
      type, 
      text, 
      sender, 
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) 
    }]);
  };

  const startOrchestration = async () => {
    if (!goal || isOrchestrating) return;
    
    setIsOrchestrating(true);
    setLogs([]);
    setFinalOutput(null);
    setMojoScore(0);
    setActiveAgents(prev => prev.map(a => ({ ...a, status: 'idle' })));
    
    addLog('system', `Initiating MoJo Engine for: "${goal}"`);

    const generator = runOrchestration(goal);
    
    for await (const step of generator) {
      switch (step.type) {
        case 'agent_start':
          setActiveAgents(prev => prev.map(a => 
            a.id === step.id ? { ...a, status: 'working' } : a
          ));
          addLog(step.id, step.text, step.id);
          break;
        case 'log':
          addLog(step.id, step.text, step.id);
          break;
        case 'agent_stop':
          setActiveAgents(prev => prev.map(a => 
            a.id === step.id ? { ...a, status: 'completed' } : a
          ));
          addLog('system', `${step.id.toUpperCase()} phase complete.`, 'SYSTEM');
          break;
        case 'update_mojo':
          setMojoScore(step.value);
          break;
        case 'final_output':
          setFinalOutput(step.text);
          break;
      }
    }
    
    setIsOrchestrating(false);
    addLog('system', 'Orchestration successfully completed. Finalizing MoJo yield...', 'SYSTEM');
  };

  return (
    <div className="app-container">
      <header className="glass">
        <div className="logo-section">
          <h1>MoJo<span>Engine</span></h1>
          <p className="subtitle">Autonomous Multi-Agent Orchestrator</p>
        </div>
        <div className="stats-section">
          <div className="stat-card glass">
            <label>MoJo Yield</label>
            <div className="value">{mojoScore.toFixed(1)}x</div>
          </div>
        </div>
      </header>

      <div className="input-section glass">
        <input 
          type="text" 
          placeholder="Enter a complex objective (e.g. 'Build a market entry strategy for AI legal tech')" 
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && startOrchestration()}
          disabled={isOrchestrating}
        />
        <button onClick={startOrchestration} className="glow-on-hover" disabled={isOrchestrating}>
          {isOrchestrating ? 'Orchestrating...' : 'Execute Orchestration'}
        </button>
      </div>

      <main className="grid-layout">
        <aside className="agents-panel glass">
          <h3>Active Agents</h3>
          <div className="agent-list">
            {activeAgents.map(agent => (
              <div key={agent.id} className={`agent-card glass ${agent.status}`}>
                <span className="avatar">{agent.avatar}</span>
                <div className="agent-info">
                  <h4>{agent.name}</h4>
                  <p>{agent.status}</p>
                </div>
                {agent.status === 'working' && <div className="spinner"></div>}
              </div>
            ))}
          </div>
        </aside>

        <section className="war-room glass">
          <div className="panel-header">
            <h3>Orchestration War Room</h3>
            <span className="badge">LIVE</span>
          </div>
          <div className="log-container">
            {logs.map((log, i) => (
              <div key={i} className={`log-entry ${log.type}`}>
                <span className="time">[{log.time}]</span>
                <span className="sender">{log.sender}</span>
                <p className="text">{log.text}</p>
              </div>
            ))}
            {isOrchestrating && <div className="log-entry typing-animation">Engine status: optimizing...</div>}
            {!isOrchestrating && logs.length === 0 && <div className="log-entry system">Ready for command.</div>}
          </div>
        </section>

        <aside className="output-panel glass">
          <h3>Final Output</h3>
          <div className="output-content">
            {finalOutput ? (
              <div className="markdown-view">
                {finalOutput.split('\n').map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            ) : (
              <div className="output-placeholder">
                Waiting for orchestration to complete...
              </div>
            )}
          </div>
        </aside>
      </main>
    </div>
  );
}

export default App;
