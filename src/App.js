import "./App.css";
import Navbar from "./Components/Navbar.js";
import Card from "./Components/Card.js";
import img1 from "./assets/images/Project1.png";
import img2 from "./assets/images/Project2.png";
import img3 from "./assets/images/Project3.png";
import img4 from "./assets/images/Project4.png";
import img5 from "./assets/images/Project5.png";
import img6 from "./assets/images/Project6.png";
import img7 from "./assets/images/Project7.png";
import img8 from "./assets/images/Project8.png";
import img9 from "./assets/images/Project9.png";
import img10 from "./assets/images/Project10.png";
import Footer from "./Components/Footer.js";

const App = () => {
  return (
    <>
      <Navbar />
      <div className="container1 mt-3">
        <h1 className="text-center text-primary">Hello, World!</h1>
        <p className="text-center text-secondary">Welcome to my React Bootstrap App.</p>
        
        <div className="d-flex justify-content-center">
          <button className="btn btn-primary">Click Me</button>
        </div>
      </div>

      <div className="container mt-3">
        <div className="row">
          <Card img={img1} title="React-Project 1" description="A modern and responsive React JS application that showcases various programming tutorial playlists." link="https://github.com/tusharkanta-behera/react-project1" />
          <Card img={img2} title="React-Project 2" description="A React.js application demonstrating component-based architecture with student cards." link="https://github.com/tusharkanta-behera/react-project2" />
          <Card img={img3} title="React-Project 3" description="A React.js application showcasing a responsive and interactive user interface with dynamic data rendering." link="https://github.com/tusharkanta-behera/react-project3" />
          <Card img={img4} title="React-Project 4" description="A React.js application demonstrating advanced state management and component communication patterns." link="https://github.com/tusharkanta-behera/react-project4" />
          <Card img={img5} title="React-Project 5" description="An application showcasing a responsive and interactive user interface with dynamic data rendering." link="https://github.com/tusharkanta-behera/react-project5" />
          <Card img={img6} title="React-Project 6" description="An application demonstrating advanced state management and component communication patterns." link="https://github.com/tusharkanta-behera/react-project6" />
          <Card img={img7} title="React-Project 7" description="An application showcasing a responsive, interactive user interface, dynamic data and state management." link="https://github.com/tusharkanta-behera/react-project7" />
          <Card img={img8} title="React-Project 8" description="A React.js application demonstrating advanced state management and component communication patterns." link="https://github.com/tusharkanta-behera/react-project8" />
          <Card img={img9} title="React-Project 9" description="A React.js application showcasing a responsive and interactive user interface with dynamic data rendering." link="https://github.com/tusharkanta-behera/react-project9" />
          <Card img={img10} title="React-Project 10" description="A React.js application demonstrating advanced state management and component communication patterns." link="https://github.com/tusharkanta-behera/react-project10" />
        </div>
      </div>
      <Footer />
    </>
  )
}
export default App;