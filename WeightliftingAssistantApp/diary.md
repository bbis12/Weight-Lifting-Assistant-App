#Final Year Project diary Gyumin Kim 101029350, Building a mobile application: Smart Weightlifting Assistant
# 10.OCT.2024
In the first two weeks, I conducted market research to explore existing weightlifting apps and determine the core design and technologies for my project. 
Today, I successfully cloned the project files from the GitLab repository and reviewed the initial setup. 
This helped me understand the structure of the project and identify areas that required immediate attention. 
Further research into popular weightlifting apps will guide the design of features that are user-focused and engaging.

# 14.OCT.2024
This week, I set up Android Studio and began learning Kotlin, the programming language initially chosen for the project. 
I aimed to finish the basics by Wednesday to start building the app’s core structure. While Kotlin seemed daunting at first, 
I found it relatively manageable due to its similarity to Java, a language I have been using for the past two years. 
This gave me confidence in my ability to adapt to new technologies. By the end of the week, I planned to start developing the main page of the app, 
a crucial milestone for its functionality. 
# 16.OCT.2024
Self-teaching Kotlin has been a rewarding experience so far. 
I initially worried about learning a new language, but Kotlin’s resemblance to Java eased the learning curve.
 The process also highlighted the importance of leveraging my prior knowledge to accelerate progress. 
 With this foundation, I will begin designing the app's main page and its user interface. Reflecting on this week,
  I realized the value of adaptability and how breaking challenges into smaller tasks can make them more manageable.
# 21.OCT.2024
I started programming in MainActivity.kt, the entry point for my app. It controls what happens when the app launches, 
including navigation and user interactions. For the user interface (UI), I worked on activity_main.xml, designing the layout of the main screen. 
This included adding basic elements like buttons and text fields. Working with these files helped me understand the interplay between code and UI design,
 an important concept for creating a seamless user experience.
# 5.NOV.2024
After much deliberation, I decided to switch from Kotlin and Android Studio to React Native and VS Code. 
The complexity of Kotlin and the steep learning curve of Android Studio hindered my progress. 
React Native offers more flexibility and aligns better with my project goals. This decision marked a significant shift,
 but it felt necessary to keep me motivated and productive. I deleted all resources related to Kotlin and began reconfiguring the project using the new environment. 
 This change reinforced the importance of assessing and adapting my tools to meet project needs effectively.

# 8. NOV. 2024
Following the transition to React Native, I spent today researching libraries to implement key app features.
 I explored react-native-chart-kit for progress graphs and react-native-calendars for workout tracking. 
 This research was insightful, as it clarified how these libraries could streamline feature development. 
 My focus now is on integrating these tools effectively to align with the app's goals. Reflecting on this, 
 I realized the importance of choosing the right resources to simplify complex functionalities.

# 10.NOV.2024
Significant progress was made on the Calendar screen today. 
I designed the basic layout and successfully integrated react-native-calendars to enable date selection.
 Testing the feature revealed a few nuances, such as marking selected dates dynamically, which worked as intended. 
 While there is still more to do, such as adding workout tracking, these initial steps established a solid foundation. 
 The process also emphasized the importance of iterative testing to ensure functionality at each stage.


# 14.NOV.2024
Work on the Calendar screen advanced further as I implemented the workout logging feature. 
Users can now input exercise names, sets, and reps. During testing, I encountered a bug where the workout list didn’t update dynamically. 
Rechecking and refining the state update logic resolved the issue. These challenges highlighted the importance of debugging and 
refining core features to ensure a smooth user experience. The functionality is shaping up well, and I feel confident in its potential to engage users.

# 19.NOV.2024
I continued working with React Native and Expo to set up the app’s foundational configuration. 
My primary focus has been on designing the overall layout and ensuring that it aligns with the user journey envisioned during the planning phase. 
Once the design is complete, I will begin coding the individual components. This phase reinforced the importance of a 
well-structured design process as it serves as the backbone for development.

# 27.NOV.2024 
Today, I implemented the main screen and added the bottom navigation bar using the Expo framework. 
The navigation includes five key sections: Home, Calendar, Arena, Friends, and Profile. These serve as skeleton layouts for the app’s core functionalities. 
Completing this task was rewarding, as it brought structure and cohesiveness to the app, making it easier to navigate during future development.
# 2.DEC.2024
I made significant progress by adding functionality to the bottom navigation bar. 
The five buttons—Home, Calendar, Arena, Friends, and Profile—are now fully integrated, and I began implementing their respective features. 
While they remain skeleton layouts, the structure is robust enough to support the app’s planned functionality. Reflecting on this milestone, 
I realized how critical navigation is for creating an intuitive user experience.

# 5.DEC.2024
The Profile screen was completed today. It allows users to record their body weight, muscle mass percentage, and body fat percentage. 
Additionally, users can view their progress through interactive graphs, which provide a visual representation of their fitness journey. 
This task was both challenging and fulfilling, as it combined design, functionality, and data visualization into a single feature.
 This screen represents a key component of the app’s goal to motivate users by tracking tangible results.

# 10.DEC.2024
Today, I finalized the Home screen by adding activity logs and improving the design of quick stats cards. 
Users can now see a summary of their weight, muscle mass, and body fat progress at a glance. I also enhanced the user interface to make 
the screen more polished and interactive. Completing this task was highly satisfying, as it ties together several features to create an engaging user experience. 
Reflecting on this progress, I feel more confident about the app’s overall direction and its potential impact.

# 30.JAN.2025
Term 2 has begun. Backend implementation has to be initiliased as soon as possible. Next Monday, final year project meeting will be held place. After getting some advice, the project progress will be accelerated. 

# 5.FEB.2025
Following the initial project meeting this week, I received constructive feedback and clarity regarding the backend requirements. I began integrating Firebase Authentication into the app to allow users to sign up and log in securely. Setting up Firebase was slightly complex due to the permissions and app registration steps, but the official documentation was helpful. By the end of the week, I had successfully enabled email/password login and navigation redirection after authentication.

# 12.FEB.2025
Firebase integration progressed smoothly. I added form validation and toast messages to provide user feedback on login/signup status. After confirming that Firebase Auth was functioning reliably, I shifted focus to Firestore setup. While full workout syncing isn’t yet implemented, Firestore will store user profile data securely. I also researched how to structure user documents to support future scalability. This week marked the start of backend and frontend working together.

# 19.FEB.2025
I began rethinking the “Arena” and “Friends” features from Term 1. Due to the technical complexity of online multiplayer functionality and real-time friend interactions, I decided to remove these components. Instead, I implemented two offline-friendly features: Attendance Tracking and a Workout Journal. These are more aligned with the app’s offline-first approach and simplify development without compromising user value.

# 25.FEB.2025
The Attendance Tracking screen was successfully implemented. Users can now mark daily check-ins, which update a visual calendar and increase XP. I added a level-up mechanic based on XP, and streaks are recorded. I also introduced badges for hitting streak milestones (3, 7, and 14 days). This new screen enhances user motivation without requiring network connectivity.

# 3.MAR.2025
Development of the Journal screen began. I used AsyncStorage to locally store daily reflections written by users. Journal entries now persist between sessions and can be deleted or reset entirely. These updates introduced a reflective and mindful component to the app, balancing the habit-based motivation of the attendance feature.

# 10.MAR.2025
I created unit tests for the Journal screen using @testing-library/react-native. These tests covered functionality such as adding entries, preventing empty entries, and resetting the journal. Writing test cases made me more aware of how crucial error handling and confirmation prompts are in user-focused apps. This experience has greatly improved my confidence in writing testable code.

# 15.MAR.2025
The Class, Activity, and Use Case Diagrams were completed for the final report. I used draw.io to visualise the system’s architecture and workflows. These diagrams illustrate key components like FirebaseAuth, AsyncStorage, and user interactions such as journal entries and check-ins. They helped me better understand how components interact and will enhance the clarity of my documentation.

# 22.MAR.2025
I turned my attention to the visual polish of the application. I reviewed font choices, button sizes, and layout spacing to improve accessibility. The dark mode theme was kept consistent throughout the app to reduce eye strain. I also implemented iconography from Material Community Icons for clear and familiar visual cues across screens.

# 28.MAR.2025
Prototyping and iteration continued. I referenced my initial sketch from November and compared it to the current implementation. Several design decisions changed, such as increasing button size and adding confirmation messages after critical actions. These improvements came from self-evaluation and informal peer feedback.

# 4 APR.2025
I wrote the Testing & Evaluation section of the report. It includes both manual tests on iOS and Android devices and unit testing. Known bugs—like timer continuing after modal close—were resolved by scoping the timer lifecycle. Peer feedback also highlighted the simplicity of the design, which validated my UX decisions.

# 10.APR.2025
Work on the Professional Issues and Self-Reflection chapters began. I discussed topics like data privacy, ethical design of gamification, and platform dependency. Reflecting on the project, I acknowledged how changing frameworks early on (from Kotlin to React Native) was a difficult decision but ultimately beneficial for both productivity and learning.

# 15.APR.2025
With the app complete, I documented the deployment process and added a guide for running the project using Expo Go. The modular structure and use of platform-agnostic libraries make the app highly maintainable. I also submitted a demo video showcasing core features: login/signup, calendar workout logging, attendance streaks, and journal entries.

# 18.APR.2025
The final report is complete. It includes detailed sections on methodology, features, testing, ethical considerations, and future improvements. Looking back, this project has significantly improved my skills in React Native, Firebase, UI/UX design, and mobile development workflow. I’m proud of how far the app has come since its initial prototype.

