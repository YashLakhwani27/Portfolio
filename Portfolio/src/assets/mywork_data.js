import SRMS from '../assets/SRMS.png'
import TweetCreate from '../assets/TweetCreateWebApplication.png'
import DailyExpenseTracker from '../assets/DailyExpenseTracker.png'
import TextToSpeechConvertor from '../assets/TextToSpeechConvertor.png'

const mywork_data = [
    {
        w_no:1,
        w_name:"Student Result Management System",
        w_img:SRMS,
        w_desc: "The Student Result Management System (SRMS) is a web application built with Django that securely manages academic results. It offers a clear separation of access: students can only log in to view their individual results and notices, while the administrators have full control to manage classes, subjects, student records, upload results, and publish notices. "
    },
    {
        w_no:2,
        w_name:"Daily Expense Tracker",
        w_img:DailyExpenseTracker,
        w_desc: "A Daily Expense Tracker built with React (frontend) and Django (backend) that enables users to effortlessly manage and log daily expenditures. It features a comprehensive dashboard with real-time analytics, including daily, weekly, monthly, and yearly summaries, presented with an intuitive Pie Chart visualization.",
    },
    {
        w_no:3,
        w_name:"Tweet Create Web Application",
        w_img:TweetCreate,
        w_desc: "A Twitter-like web application built with Django that empowers users with full CRUD (Create, Read, Update, Delete) functionality for tweets, including image support. It features a centralized feed for viewing all users' posts and includes a robust search function to discover content.",
    },
]
 
export default mywork_data;