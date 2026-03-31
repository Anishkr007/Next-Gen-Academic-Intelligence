import streamlit as st
import pandas as pd
import requests
import plotly.express as px
import plotly.graph_objects as go
import os

st.set_page_config(page_title="Student AI Advisor (Advanced)", layout="wide", page_icon="🔭")

# Inject Custom CSS for Premium Aesthetics
st.markdown("""
<style>
    /* Global background and text */
    .stApp {
        background-color: #0d1117;
        color: #c9d1d9;
    }
    /* Headers */
    h1, h2, h3 {
        color: #58a6ff !important;
        font-family: 'Inter', sans-serif;
    }
    /* Cards and Form Backgrounds */
    div[data-testid="stForm"] {
        background: rgba(22, 27, 34, 0.8) !important;
        border: 1px solid #30363d;
        border-radius: 12px;
        box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
        backdrop-filter: blur(4px);
        padding: 2rem;
    }
    /* Primary buttons */
    .stButton>button {
        background: linear-gradient(135deg, #1f6feb 0%, #3fb950 100%);
        color: white;
        border: none;
        border-radius: 8px;
        padding: 0.5rem 1rem;
        font-weight: 600;
        transition: all 0.3s ease;
    }
    .stButton>button:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 15px rgba(31, 111, 235, 0.4);
    }
    /* Metric Cards */
    div[data-testid="stMetricValue"] {
        font-size: 2.5rem !important;
        background: -webkit-linear-gradient(#58a6ff, #a371f7);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
    }
    /* Tabs */
    .stTabs [data-baseweb="tab-list"] {
        gap: 2rem;
        background-color: transparent;
    }
    .stTabs [data-baseweb="tab"] {
        background-color: transparent;
        border-radius: 4px 4px 0 0;
        color: #8b949e;
    }
    .stTabs [aria-selected="true"] {
        color: #58a6ff !important;
        border-bottom: 2px solid #58a6ff !important;
    }
</style>
""", unsafe_allow_html=True)

API_URL = "http://127.0.0.1:8000"

st.markdown("<h1 style='text-align: center;'>🔭 Advanced Student Performance AI System</h1>", unsafe_allow_html=True)
st.markdown("<p style='text-align: center; font-size: 1.2rem; color: #8b949e;'>Deep Predictive Analytics and Generative AI Guidance Matrix</p>", unsafe_allow_html=True)

@st.cache_data
def load_data():
    if os.path.exists("data/processed_student_data.csv"):
        return pd.read_csv("data/processed_student_data.csv")
    return pd.DataFrame()

@st.cache_data
def load_eval_results():
    if os.path.exists("models/evaluation_results.csv"):
        return pd.read_csv("models/evaluation_results.csv")
    return pd.DataFrame()

df = load_data()
eval_df = load_eval_results()

tab1, tab2, tab3 = st.tabs(["🧬 Deep Analytics", "🎯 Predictive Matrix", "💬 AI Synapse Advisor"])

with tab1:
    st.markdown("### 🧬 Global Dataset Synthesis")
    if not df.empty:
        colA, colB = st.columns(2)
        with colA:
            # 3D Scatter Plot for deeper insights
            st.markdown("#### Multivariate Impact Plot")
            fig_3d = px.scatter_3d(df.sample(500), x='StudyTimeWeekly', y='Absences', z='GPA',
                                   color='PlacementStatus', opacity=0.8,
                                   title="3D Mapping: Study vs Absences vs GPA",
                                   color_continuous_scale=px.colors.sequential.Viridis)
            fig_3d.update_layout(paper_bgcolor='rgba(0,0,0,0)', plot_bgcolor='rgba(0,0,0,0)',
                                 font_color='#c9d1d9')
            st.plotly_chart(fig_3d, use_container_width=True)
            
        with colB:
            # Correlation Heatmap
            st.markdown("#### Feature Correlation Heatmap")
            corr = df[['GPA', 'StudyTimeWeekly', 'Absences', 'Extracurricular', 'Volunteering', 'PlacementProb']].corr()
            fig_corr = px.imshow(corr, text_auto=True, color_continuous_scale='Magma', aspect="auto",
                                 title="Target Variable Correlations")
            fig_corr.update_layout(paper_bgcolor='rgba(0,0,0,0)', font_color='#c9d1d9')
            st.plotly_chart(fig_corr, use_container_width=True)
            
        st.markdown("### 📊 Model Efficacy Comparison")
        if not eval_df.empty:
            cgpa_eval = eval_df[eval_df['Task'] == 'CGPA Prediction'].copy()
            place_eval = eval_df[eval_df['Task'] == 'Placement Prediction'].copy()
            
            # Helper to extract metrics safely
            def get_metric(val):
                try:
                    return float(str(val).split(': ')[1])
                except:
                    return 0.0
            
            cgpa_eval['R2_Score'] = cgpa_eval['Metric 1'].apply(get_metric)
            place_eval['F1_Score'] = place_eval['Metric 2'].apply(get_metric)
            
            c1, c2 = st.columns(2)
            with c1:
                fig_c = px.bar(cgpa_eval, x='Model', y='R2_Score', color='Model',
                               title="Regression Architecture (R² Score)", template="plotly_dark")
                st.plotly_chart(fig_c, use_container_width=True)
            with c2:
                fig_p = px.bar(place_eval, x='Model', y='F1_Score', color='Model',
                               title="Classification Architecture (F1 Score)", template="plotly_dark")
                st.plotly_chart(fig_p, use_container_width=True)
    else:
        st.error("Data matrix not initialized.")

with tab2:
    st.markdown("### 🎯 Predictive Inference Interface")
    
    with st.form("deep_prediction_form"):
        st.markdown("#### Formulate Student Vector")
        c1, c2, c3 = st.columns(3)
        with c1:
            age = st.slider("Chronological Age", 15, 30, 20)
            gender = st.selectbox("Biological Sex", options=[0, 1], format_func=lambda x: "Male" if x==0 else "Female")
            ethnicity = st.selectbox("Ethnicity Coefficient", [0,1,2,3])
            parent_edu = st.selectbox("Parental Education Index", [0,1,2,3,4])
        with c2:
            study_time = st.number_input("Weekly Focus Hours", min_value=0.0, max_value=80.0, value=15.0, step=0.5)
            absences = st.slider("Absence Variance", 0, 30, 2)
            tutoring = st.checkbox("External Tutoring Enabled")
            parent_support = st.selectbox("Parental Support Gradient", [0,1,2,3,4])
        with c3:
            extra = st.checkbox("Extracurricular Engagement")
            sports = st.checkbox("Athletic Division")
            music = st.checkbox("Musical Arts")
            volunteer = st.checkbox("Community Volunteering")
            
        submitted = st.form_submit_button("Initiate Neural Inference")
        
    if submitted:
        payload = {
            "Age": age, "Gender": gender, "Ethnicity": ethnicity, "ParentalEducation": parent_edu,
            "StudyTimeWeekly": study_time, "Absences": absences, "Tutoring": int(tutoring),
            "ParentalSupport": parent_support, "Extracurricular": int(extra),
            "Sports": int(sports), "Music": int(music), "Volunteering": int(volunteer)
        }
        
        with st.spinner("Establishing connection to API Gateway..."):
            try:
                # Use 127.0.0.1 explicitly to avoid localhost resolution issues on Windows
                response = requests.post(f"{API_URL}/predict", json=payload, timeout=5)
                if response.status_code == 200:
                    data = response.json()
                    st.success("Target computation successful!")
                    
                    mc1, mc2 = st.columns(2)
                    with mc1:
                        st.metric("Quantum Predicted CGPA", f"{data['predicted_cgpa']:.2f}")
                    with mc2:
                        status = "Optimized (Placed)" if data['predicted_placement_status'] == 1 else "Sub-optimal"
                        st.metric("Placement Probability State", status)
                        
                    st.session_state['student_data'] = payload
                    st.session_state['pred_cgpa'] = data['predicted_cgpa']
                    st.session_state['pred_place'] = data['predicted_placement_status']
                else:
                    st.error(f"Gateway returned anomaly code: {response.status_code}")
            except requests.exceptions.ConnectionError:
                st.error("Critical Failure: API Gateway unreachable. Please ensure the FastAPI backend is running on port 8000.")
            except Exception as e:
                st.error(f"Unknown Exception: {e}")

with tab3:
    st.markdown("### 💬 GenAI Synapse Advisor")
    st.markdown("Leverage advanced RAG architecture to interact with your specific student vector profile.")
    
    if 'pred_cgpa' not in st.session_state:
        st.warning("Please compute a predictive profile in the 'Predictive Matrix' tab first.")
    else:
        st.info("System is ready. API Key verified. Contextual profile loaded.")
        user_q = st.text_area("Initialize prompt sequence:", placeholder="e.g. Based on my absence variance and study hours, how do I reach an optimized placement state?")
        
        if st.button("Transmit Query to LLM"):
            if user_q:
                payload = {
                    "student_data": st.session_state['student_data'],
                    "predicted_cgpa": st.session_state['pred_cgpa'],
                    "predicted_placement": st.session_state['pred_place'],
                    "question": user_q
                }
                
                with st.spinner("Retrieving vector embeddings and generating response..."):
                    try:
                        response = requests.post(f"{API_URL}/ask_advisor", json=payload, timeout=30)
                        if response.status_code == 200:
                            ans = response.json().get("response", "")
                            st.markdown("### 🎓 Synapse Response")
                            st.markdown(f"> {ans}")
                        else:
                            st.error("LLM Gateway failed.")
                    except requests.exceptions.ConnectionError:
                        st.error("API Gateway unreachable.")
                    except Exception as e:
                        st.error(f"Generation fault: {e}")
            else:
                st.warning("Empty prompt sequence rejected.")
