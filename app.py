import streamlit as st
import time
import pandas as pd

st.set_page_config(
    page_title="MoJo Engine | Multi-Agent Orchestrator",
    page_icon="🚀",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom CSS for "Premium" Look
st.markdown("""
    <style>
    .main {
        background-color: #0e1117;
    }
    .stApp {
        background: radial-gradient(circle at 20% 20%, rgba(99, 102, 241, 0.05) 0%, transparent 40%),
                    radial-gradient(circle at 80% 80%, rgba(16, 185, 129, 0.05) 0%, transparent 40%);
    }
    h1 {
        font-family: 'Outfit', sans-serif;
        font-weight: 800;
        background: linear-gradient(135deg, #ffffff 30%, #6366f1 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        letter-spacing: -0.02em;
    }
    .mojo-yield {
        font-size: 2.5rem;
        font-weight: 800;
        color: #10b981;
    }
    </style>
""", unsafe_allow_html=True)

# Sidebar
with st.sidebar:
    st.image("https://via.placeholder.com/150/6366f1/ffffff?text=MoJo+Engine", width=100)
    st.title("Orchestrator Control")
    st.divider()
    
    st.subheader("MoJo Dashboard")
    yield_placeholder = st.empty()
    yield_placeholder.markdown('<p class="mojo-yield">0.0x</p>', unsafe_allow_html=True)
    st.caption("Yield = Output Impact / Human Time")
    
    st.divider()
    st.subheader("Active Agents")
    agents = {
        "Researcher": "🔍",
        "Architect": "🏗️",
        "Creator": "✍️",
        "Critic": "⚖️"
    }
    for agent, emoji in agents.items():
        st.write(f"{emoji} **{agent}**")

# Main UI
st.title("MoJo Engine")
st.markdown("### Autonomous Multi-Agent Orchestrator")

goal = st.text_input("Enter a complex objective:", placeholder="e.g. Build a market entry strategy for AI legal tech")

if st.button("Execute Orchestration", type="primary", use_container_width=True):
    if not goal:
        st.warning("Please enter a goal first.")
    else:
        # Orchestration Simulation
        st.write(f"---")
        
        # 1. Research
        with st.status("Researcher is analyzing market data...", expanded=True) as status:
            time.sleep(2)
            st.write(f"Found 12 relevant sources for '{goal}'.")
            time.sleep(1)
            st.write("Extracting key trends and competitor benchmarks...")
            time.sleep(1)
            status.update(label="Research Phase Complete ✅", state="complete", expanded=False)
        yield_placeholder.markdown('<p class="mojo-yield">2.5x</p>', unsafe_allow_html=True)

        # 2. Architect
        with st.status("Architect is designing strategic framework...", expanded=True) as status:
            time.sleep(2)
            st.write("Mapping data to SWOT + Blue Ocean Strategy models.")
            time.sleep(1)
            st.write("Optimizing information hierarchy for executive impact.")
            time.sleep(1)
            status.update(label="Architect Phase Complete ✅", state="complete", expanded=False)
        yield_placeholder.markdown('<p class="mojo-yield">5.8x</p>', unsafe_allow_html=True)

        # 3. Creator
        with st.status("Creator is drafting executive memo...", expanded=True) as status:
            time.sleep(3)
            st.write("Generating 1,200 words of high-fidelity strategy content.")
            time.sleep(1)
            st.write("Synthesizing action items and budget projections.")
            time.sleep(1)
            status.update(label="Creator Phase Complete ✅", state="complete", expanded=False)
        yield_placeholder.markdown('<p class="mojo-yield">12.4x</p>', unsafe_allow_html=True)

        # 4. Critic
        with st.status("Critic is auditing for 'MoJo' impact...", expanded=True) as status:
            time.sleep(2)
            st.write("Refining tone and removing redundant clauses.")
            time.sleep(1)
            st.write("Final validation against First Principles.")
            time.sleep(1)
            status.update(label="Critic Phase Complete ✅", state="complete", expanded=False)
        yield_placeholder.markdown('<p class="mojo-yield">18.2x</p>', unsafe_allow_html=True)

        # Final Output
        st.success("Orchestration Complete!")
        st.divider()
        st.markdown(f"""
        # Executive Strategy Memo: {goal}
        
        ## 1. Executive Summary
        Our autonomous research identifies a major gap in the market. By leveraging multi-agent orchestration, we have reduced the strategic planning cycle from 12 hours to 15 seconds.
        
        ## 2. Competitive Landscape
        The research shows high fragmentation among incumbents, providing a 'Blue Ocean' opportunity for a Model Jockey-led initiative.
        
        ## 3. Strategic Action Items
        - **Phase 1**: Initiate parallel model research via the MoJo Engine.
        - **Phase 2**: Deploy the Architect agent to define the tech stack.
        - **Phase 3**: Automated content distribution via the Creator pipeline.
        
        *MoJo Yield Final Calculation: 18.2x Improvement in Operational Efficiency.*
        """)
        
        st.balloons()

else:
    st.info("The MoJo Engine will simulate a multi-agent collaboration to solve your goal.")
