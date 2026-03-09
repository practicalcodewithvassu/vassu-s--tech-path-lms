import React, { useState, useEffect } from 'react';
import { Editor } from '@monaco-editor/react';
import { useNavigate } from 'react-router-dom';
import './HtmlCourse.css';

const HtmlCourse = () => {
    const navigate = useNavigate();
    
    const lessons = [
        { 
            id: 1, 
            title: "1. What is HTML?", 
            theory: "HTML అంటే వెబ్‌సైట్ యొక్క అస్థిపంజరం (Skeleton) లాంటిది. ఇది లేకుండా వెబ్‌సైట్ ఊహించలేము! ఇక్కడ మనం tags వాడుతాం. HTML is the building block of web pages. It tells the browser how to display content.",
            defaultCode: "<html>\n  <body>\n    <h1>Hello Students!</h1>\n    <p>Welcome to Vassu Tech Path.</p>\n  </body>\n</html>"
        },
        { 
            id: 2, 
            title: "2. Structure & Tags", 
            theory: "HTML పేజీ కి ఒక పద్ధతి ఉంటుంది. <!DOCTYPE html> అనేది బ్రౌజర్ కి ఇది HTML5 అని చెబుతుంది. <html> అనేది మెయిన్ రూట్. <body> లో మనం రాసేది వెబ్‌సైట్ లో కనిపిస్తుంది.",
            defaultCode: "<!DOCTYPE html>\n<html>\n<body>\n  <h2>Structure nerchukundham</h2>\n  <p>Tags are very important!</p>\n</body>\n</html>"
        },
        { 
            id: 3, 
            title: "3. Links (లింక్స్)", 
            theory: "ఒక పేజీ నుండి ఇంకో పేజీ కి వెళ్ళడానికి <a> tag వాడుతాం. Links are used to navigate. Syntax: <a href='url'>Text</a>",
            defaultCode: "<a href='https://www.google.com'>Click here to search Google</a>"
        },
        { 
            id: 4, 
            title: "4. Forms (ఫారమ్స్)", 
            theory: "యూజర్ నుండి డేటా తీసుకోవడానికి Forms వాడతాం. Input tags ద్వారా పేరు, ఈమెయిల్ వంటివి సేకరించవచ్చు. Forms are for user input like Name, Email, etc.",
            defaultCode: "<form>\n  <label>Name:</label>\n  <input type='text' placeholder='Enter Name'>\n  <button type='submit'>Submit</button>\n</form>"
        },
        { 
            id: 5, 
            title: "5. Tables (టేబుల్స్)", 
            theory: "డేటా ని వరుసలలో (Rows) మరియు నిలువు వరుసలలో (Columns) అమర్చడానికి Tables వాడతాం. We use <table>, <tr> (row), and <td> (data cell).",
            defaultCode: "<table border='1'>\n  <tr>\n    <th>Subject</th>\n    <th>Marks</th>\n  </tr>\n  <tr>\n    <td>HTML</td>\n    <td>100</td>\n  </tr>\n</table>"
        }
    ];

    const [currentLesson, setCurrentLesson] = useState(lessons[0]);
    const [code, setCode] = useState(lessons[0].defaultCode);
    const handleSave = () => {
        localStorage.setItem(`vassu_lesson_${currentLesson.id}`, code);
        alert("Success! నీ కోడ్ సేవ్ అయింది. (Code Saved Successfully!) ✅");
    };
    const handleLessonClick = (lesson) => {
        setCurrentLesson(lesson);
        const savedCode = localStorage.getItem(`vassu_lesson_${lesson.id}`);
        setCode(savedCode ? savedCode : lesson.defaultCode);
    };

    return (
        <div className="lms-container">
            <div className="lms-sidebar">
                <div className="sidebar-header">
                    <h3>VASSU TECH <span>ACADEMY</span></h3>
                </div>
                <div className="lesson-list">
                    {lessons.map((lesson) => (
                        <div 
                            key={lesson.id} 
                            className={`lesson-item ${currentLesson.id === lesson.id ? 'active' : ''}`}
                            onClick={() => handleLessonClick(lesson)}
                        >
                            {lesson.title}
                        </div>
                    ))}
                </div>
                <button className="dashboard-back-btn" onClick={() => navigate('/dashboard')}>
                    ← BACK TO HOME
                </button>
            </div>

            <div className="lms-main-content">
                <div className="top-nav-bar">
                    <h2>{currentLesson.title}</h2>
                    <button className="save-btn" onClick={handleSave}>💾 SAVE PROGRESS</button>
                </div>

                <div className="theory-content">
                    <p>{currentLesson.theory}</p>
                </div>

                <div className="workspace-panel">
                    <div className="editor-side">
                        <div className="panel-label">EDITOR (VS CODE)</div>
                        <Editor
                            height="100%"
                            theme="vs-dark"
                            defaultLanguage="html"
                            value={code}
                            onChange={(value) => setCode(value)}
                            options={{ fontSize: 16, minimap: { enabled: false }, automaticLayout: true }}
                        />
                    </div>
                    <div className="preview-side">
                        <div className="panel-label">LIVE PREVIEW</div>
                        <iframe title="preview" srcDoc={code} className="output-frame" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HtmlCourse;