# **Food Nutrition Explorer**

[video: attachment:e2687003-9db0-4d2b-bd34-17e030109332:Screen_Recording_2026-06-15_at_9.21.02_PM.mov]

**Video 1:** Food Nutrition Explorer interface demonstrating object-based interaction and contextual information visualization within a real-time 3D environment.

---

## **Project Overview**

Mixed Reality, Spatial Computing, and Interactive Environments continue to redefine how users interact with digital information. Rather than presenting information through traditional menus, forms, or dashboards, modern interactive systems increasingly embed information directly within visual environments and interactive objects.

Food Nutrition Explorer was developed as a small interactive Unity prototype to explore this concept. The project investigates how contextual information can be attached to digital objects and revealed through direct interaction, creating a more engaging and exploratory user experience.

Using Unity and C#, the application presents a collection of food objects inside a 3D environment. When a user selects an object, nutritional information is dynamically displayed through an information panel. Although the prototype uses food and nutrition as its application domain, the underlying interaction model can be applied to educational tools, training environments, retail experiences, and mixed reality systems.

---

## **Why This Project?**

A recurring theme across emerging technologies such as Mixed Reality, Augmented Reality, and Spatial Computing is the idea of contextual information.

Instead of asking users to search for information, modern systems increasingly aim to present information at the moment it becomes relevant.

This project was created to explore a simple version of that interaction pattern:

- How can information be linked to objects?
- How can user interaction trigger contextual information retrieval?
- How can information be presented without overwhelming the user interface?
- How can interactive environments support exploration and discovery?
The goal was not to build a nutrition application, but rather to experiment with interactive information presentation inside a real-time 3D environment.

---

## **Problem Statement**

Traditional information systems often separate information from interaction.

Users typically navigate menus, browse pages, or search through interfaces before finding relevant content.

Interactive environments offer an alternative approach where information can be connected directly to objects and revealed through interaction.

This project explores how object-based interactions can support information discovery by allowing users to actively engage with a digital environment rather than passively consuming information.

---

## **Solution**

Food Nutrition Explorer provides a simple interaction workflow.

Users interact with food objects placed inside a Unity scene.

When a food object is selected:

- The interaction event is detected
- Associated nutritional information is retrieved
- The information panel is updated
- Contextual information is presented to the user
This creates a direct relationship between user actions and information delivery.

---

## **System Architecture**

#### **Development Environment**

- Unity 6

#### **Programming Language**

- C#

#### **User Interface**

- Unity UI
- TextMeshPro

#### **Interaction Flow**

```
User Interaction
        ↓
Object Selection
        ↓
Event Trigger
        ↓
Information Retrieval
        ↓
UI Update
        ↓
Contextual Information Display
```

---

## **Design Approach**

The project was intentionally kept simple to focus on interaction design rather than application complexity.

The development process followed three stages:

#### **Scene Construction**

A small 3D environment was created using interactive food objects.

#### **Information Layer**

Each object was assigned contextual nutritional information through dedicated data components.

#### **Interaction Layer**

User interactions were connected to a shared information panel capable of updating dynamically based on object selection.

This approach separated object data, interaction logic, and user interface presentation into independent components.

---

## **Key Features**

#### **Interactive Object Selection**

Users can select individual food objects inside the scene.

#### **Dynamic Information Updates**

Information panels update automatically based on user interactions.

#### **Contextual Information Presentation**

Relevant information is displayed only when an object is selected.

#### **Event-Driven Architecture**

Object interactions trigger UI updates through Unity’s event handling system.

#### **Real-Time Visual Feedback**

Users immediately see the results of their interactions within the environment.

---

## **Technical Challenges**

### **Connecting Objects and Interface Components**

#### **Challenge**

Creating a communication mechanism between scene objects and shared interface components.

#### **Approach**

Implemented dedicated interaction handlers and centralized information management logic to coordinate UI updates.

---

### **Organizing Interactive Content**

#### **Challenge**

Separating object-specific information from interaction behaviour.

#### **Approach**

Stored contextual information within dedicated object components while maintaining reusable interaction logic.

---

### **Designing a Readable Interface**

#### **Challenge**

Presenting information without distracting from the interactive environment.

#### **Approach**

Developed a lightweight information panel that updates dynamically while preserving visibility of the scene.

---

## **Reflections**

One of the most interesting aspects of this project was observing how a simple interaction model can change the way information is consumed.

Rather than presenting information through static menus, the prototype encourages exploration through direct interaction with objects in the environment.

Although the project is intentionally small in scope, it introduces many of the interaction principles found in larger systems involving spatial interfaces, mixed reality applications, educational simulations, and interactive learning environments.

The project also provided a practical opportunity to explore Unity’s component-based architecture, event-driven interactions, and real-time user interface systems.

---

## **Future Directions**

Potential future extensions include:

- Interactive 3D food models
- Larger nutritional datasets
- Mobile deployment
- Augmented Reality integration
- Context-aware information overlays
- Personalized recommendation systems
- Voice-based interaction
- Spatial information visualization
---

## **Repository**

The complete source code and implementation are available on GitHub:

