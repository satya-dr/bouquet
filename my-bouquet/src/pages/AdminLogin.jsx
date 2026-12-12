// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import Button from '../components/common/Button';

// const AdminLogin = () => {
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   const handleLogin = (e) => {
//     e.preventDefault();
//     if (password === 'admin123') {
//       sessionStorage.setItem('bouquet_admin_auth', 'true');
//       navigate('/admin/dashboard');
//     } else {
//       setError('Invalid admin password. Try "admin123" for demo access.');
//     }
//   };

//   return (
//     <section className="py-5 bg-light min-vh-100 d-flex align-items-center">
//       <div className="container">
//         <div
//           className="card border-0 shadow-sm rounded-4 p-4 p-md-5 mx-auto"
//           style={{ maxWidth: '420px' }}
//         >
//           <div className="text-center mb-4">
//             <h4 className="fw-bold floral-brand mb-1">MyBouquet Admin</h4>
//             <p className="text-muted small mb-0">Sign in to manage orders and craft listings</p>
//           </div>

//           <form onSubmit={handleLogin}>
//             <div className="mb-3">
//               <label className="form-label small fw-semibold">Admin Password</label>
//               <input
//                 type="password"
//                 className="form-control rounded-3"
//                 placeholder="Enter admin password"
//                 required
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//               />
//               {error && <small className="text-danger d-block mt-2">{error}</small>}
//             </div>

//             <Button type="submit" variant="primary" className="w-100">
//               Login to Dashboard
//             </Button>
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AdminLogin;








import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API_BASE_URL from '../services/api';
import Button from '../components/common/Button';

const AdminLogin = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch(`${API_BASE_URL}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (data.success) {
        sessionStorage.setItem('bouquet_admin_auth', 'true');
        navigate('/admin/dashboard');
      } else {
        setError(data.message || 'Invalid admin password.');
      }
    } catch {
      setError('Cannot connect to server.');
    }
  };

  return (
    <section className="py-5 bg-light min-vh-100 d-flex align-items-center">
      <div className="container">
        <div
          className="card border-0 shadow-sm rounded-4 p-4 p-md-5 mx-auto"
          style={{ maxWidth: '420px' }}
        >
          <div className="text-center mb-4">
            <h4 className="fw-bold floral-brand mb-1">MyBouquet Admin</h4>
            <p className="text-muted small mb-0">Sign in to manage orders and bulk inquiries</p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="form-label small fw-semibold">Admin Password</label>
              <input
                type="password"
                className="form-control rounded-3"
                placeholder="Enter admin password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {error && <small className="text-danger d-block mt-2">{error}</small>}
            </div>

            <Button type="submit" variant="primary" className="w-100">
              Login to Dashboard
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default AdminLogin;