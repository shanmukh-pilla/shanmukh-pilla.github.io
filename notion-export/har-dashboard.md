# **Human Activity Recognition Dashboard**

[video: attachment:38f4892e-80e1-4a68-8a61-e7b16c356371:Shanmukh_DDF_porject_assests.mp4]

**Video 1:** Human Activity Recognition dashboard showing real-time activity classification, confidence estimation, sensor monitoring, and explainability insights.

## **Project Overview**

Human Activity Recognition (HAR) systems are increasingly used in wearable devices, healthcare monitoring, sports analytics, and intelligent environments. These systems continuously process sensor streams to infer user activities such as walking, running, standing, or sitting.

This project explores how real-time sensor-driven systems can be combined with explainable interfaces to improve transparency and user understanding.

The application simulates wearable sensor streams, classifies activity states, streams updates through Socket.IO, and visualizes predictions, confidence scores, and reasoning insights through an interactive dashboard.

Rather than focusing solely on activity prediction, the project investigates how activity recognition systems can communicate decisions through human-centered interfaces.

---

## **Why This Project?**

Many activity recognition systems prioritize classification performance but provide limited visibility into how predictions are generated.

Users often receive outputs such as:

Activity: Running

without understanding:

- Why the prediction was generated
- How confident the system is
- Which signals influenced the decision
- Whether the prediction should be trusted
As wearable computing becomes more prevalent, transparency becomes increasingly important for user trust and decision-making.

The goal of this project was to investigate how real-time activity monitoring systems can expose confidence estimates and reasoning mechanisms alongside activity predictions.

---

## **Problem Statement**

Traditional activity recognition systems frequently operate as black boxes.

While users receive activity classifications, they rarely gain insight into the reasoning process behind those predictions.

This creates challenges in:

- User trust
- Transparency
- Interpretability
- Human-AI collaboration
This project addresses that challenge by introducing an explainability layer that visualizes sensor metrics, confidence scores, and reasoning signals alongside activity predictions.

---

## **Research Motivation**

This work was inspired by research themes commonly explored within Human-Computer Interaction and Intelligent Interactive Systems, including:

- Human Activity Recognition
- Wearable Computing
- Explainable AI (XAI)
- Human-Computer Interaction (HCI)
- Sensor-Based Interfaces
- Intelligent Monitoring Systems
- Human-Centered AI
The objective was to build a prototype demonstrating how activity recognition systems can communicate decisions in a transparent and understandable manner.

---

## **Solution**

The application consists of three primary components.

### **Sensor Simulation Layer**

The backend continuously generates simulated sensor streams representing wearable device outputs.

Examples include:

- Heart Rate
- Acceleration
- Gyroscope Data
- Activity States
The simulation provides a controllable environment for testing real-time monitoring workflows.

---

### **Real-Time Monitoring Dashboard**

The React dashboard visualizes activity information through:

- KPI Metrics
- Activity Status Panels
- Confidence Indicators
- Analytics Components
- Sensor Monitoring Widgets
This creates a monitoring experience similar to interfaces used in healthcare, sports analytics, and wearable technology systems.

---

### **Explainability Layer**

The system provides contextual information that explains activity predictions.

Examples include:

- Elevated heart rate detected
- High acceleration observed
- Stable posture maintained
- Continuous movement identified
This allows users to understand why a prediction was generated rather than simply viewing the final classification result.

---

## **System Architecture**

#### **Frontend**

- React
- TypeScript
- Vite
- Recharts

#### **Backend**

- FastAPI
- Python

#### **Communication**

- REST APIs
- Socket.IO

#### **Processing Flow**

```
Sensor Simulation
        ↓
FastAPI Backend
        ↓
Activity Service
        ↓
Socket.IO Stream
        ↓
React Dashboard
        ↓
Activity Classification
        ↓
Confidence Estimation
        ↓
Explainability Layer
        ↓
User Interface
```

---

## **Key Features**

#### **Real-Time Activity Streaming**

Streams activity updates continuously through Socket.IO, enabling low-latency dashboard updates without requiring page refreshes.

#### **Activity Classification**

Supports simulated recognition of activities such as:

- Walking
- Running
- Standing
- Sitting

#### **Confidence Estimation**

Provides confidence scores that help users assess prediction reliability.

#### **Explainable Activity Recognition**

Accompanies activity predictions with human-readable reasoning statements.

#### **Interactive Dashboard**

Visualizes sensor data, confidence metrics, activity states, and explainability information through a unified interface.

#### **Modular Full-Stack Architecture**

Frontend and backend systems are separated through APIs and event-driven communication channels, supporting future scalability.

---

## **Technical Challenges**

### **Implementing Real-Time Communication**

**Challenge**

Traditional REST APIs require continuous polling to retrieve updates.

**Approach**

Integrated Socket.IO to establish persistent communication between backend services and frontend clients.

---

### **Designing Transparent Activity Monitoring**

**Challenge**

Most activity monitoring systems present classifications without context.

**Approach**

Developed an explainability layer that exposes reasoning signals and confidence information alongside predictions.

---

### **Building an Extensible Architecture**

**Challenge**

Supporting future integration with sensors and machine learning models.

**Approach**

Designed a modular architecture separating simulation, communication, visualization, and explainability responsibilities.

---

## **Future Directions**

Potential future extensions include:

- Smartwatch integration
- Wearable sensor ingestion
- Machine learning activity classification
- Historical activity analytics
- Multi-user monitoring
- Edge AI deployment
- AR/VR visualization interfaces
- Advanced explainability techniques
- Human-in-the-loop feedback systems
---

## **Repository**

The complete source code, dashboard implementation, and system architecture are available on GitHub:

---

