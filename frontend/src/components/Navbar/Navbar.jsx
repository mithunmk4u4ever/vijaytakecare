// import React from 'react';
// import { Link } from 'react-router-dom';

// export const Navbar = () => {
//   return (
//     <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
//       <div className="container">
//         <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
//           <img src="/logo.png" alt="" width="40" height="40" />
//           <span className="fw-bold text-primary">TakeCare</span>
//         </Link>
//         <button
//           className="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navbarNav"
//           aria-controls="navbarNav"
//           aria-expanded="false"
//           aria-label="Toggle navigation"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         <div className="collapse navbar-collapse" id="navbarNav">
//           <ul className="navbar-nav ms-auto">
//             <li className="nav-item"><Link className="nav-link" to="/PatientLogin">Login</Link></li>
//             <li className="nav-item"><Link className="nav-link" to="/PatientRegister">Register</Link></li>
//             <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
//             <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
//             <li className="nav-item"><Link className="nav-link" to="/admin-login">Admin</Link></li>
//             <li className="nav-item"><Link className="nav-link" to="/LabDashboard">LAB</Link></li>
//           </ul>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


// // Navbar Component
//  export const Navbar = () => (
//   <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
//     <div className="container">
//       <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
//         <img src="/logo.png" alt="TakeCare" width="40" height="40" />
//         <span className="fw-bold text-primary">TakeCare</span>
//       </Link>
//       <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
//         <span className="navbar-toggler-icon"></span>
//       </button>
//       <div className="collapse navbar-collapse" id="navbarNav">
//         <ul className="navbar-nav ms-auto">
//           <li className="nav-item"><Link className="nav-link" to="/PatientLogin">Login</Link></li>
//           <li className="nav-item"><Link className="nav-link" to="/PatientRegister">Register</Link></li>
//           <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
//           <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
//           <li className="nav-item"><Link className="nav-link" to="/admin-login">Admin</Link></li>
//           <li className="nav-item"><Link className="nav-link" to="/LabDashboard">LAB</Link></li>
//         </ul>
//       </div>
//     </div>
//   </nav>
// );
// export default Navbar;








// src/components/Navbar/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom'; // ✅ Import Link
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

export const Navbar = () => {
  const patientId = localStorage.getItem("patientId");

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
      <div className="container">
        {/* Brand */}
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyMiBhLx3QoV-tAB5qpc6zE5-RECIi1e-8hQ&s" alt="" width="40" height="40" />
          <span className="fw-bold text-primary">TakeCare</span>
        </Link>

        {/* Toggler */}
        {/* <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button> */}

        {/* Navbar Links */}
        {/* <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/PatientLogin">Login</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/PatientRegister">Register</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contact</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/admin-login">Admin</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/LabDashboard">LAB</Link>
            </li>
          </ul>
        </div> */}


         <div className="flex flex-wrap justify-center gap-4 bg-gray-100 py-3 text-sm md:text-base">
        <Link className="text-blue-600 hover:underline" to="/PatientLogin">Login</Link>
        <Link className="text-blue-600 hover:underline" to="/PatientRegister">Register</Link>
        <Link className="text-blue-600 hover:underline" to="/about">About</Link>
        <Link className="text-blue-600 hover:underline" to="/contact">Contact</Link>
        <Link className="text-blue-600 hover:underline" to="/admin-login">Admin</Link>
        <Link className="text-blue-600 hover:underline" to="/LabDashboard">LAB</Link>
        <Link className="text-blue-600 hover:underline" to={`/LabReportList/${patientId}`}>LABREPORT</Link>
      </div>









      </div>
    </nav>











  );
};

export default Navbar;
