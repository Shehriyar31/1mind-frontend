import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Badge, Navbar, Nav } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import DashboardFooter from './DashboardFooter';
import useAutoLogout from '../utils/useAutoLogout';

function UserDashboard() {
  const [userInfo, setUserInfo] = useState({});
  const [balance, setBalance] = useState(0);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const navigate = useNavigate();
  
  // Auto logout after 5 minutes of inactivity
  useAutoLogout();

  useEffect(() => {
    const user = localStorage.getItem('userLoggedIn');
    if (!user) {
      navigate('/Users/Login');
    } else {
      setUserInfo(JSON.parse(user));
      loadUserData();
      
      // Check user status every second
      const statusInterval = setInterval(checkUserStatus, 1000);
      return () => clearInterval(statusInterval);
    }
  }, [navigate]);

  const checkUserStatus = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('userLoggedIn'));
      if (!user) return;
      
      const userId = user.id || user._id;
      if (!userId) return;
      
      const response = await fetch(`http://localhost:5000/api/auth/user-status/${userId}`);
      const data = await response.json();
      
      if (!data.exists || !data.isActive) {
        localStorage.removeItem('userLoggedIn');
        toast.error('Your account has been deactivated. Please contact admin.');
        navigate('/Users/Login');
      }
    } catch (error) {
      console.error('Status check failed');
    }
  };

  const loadUserData = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('userLoggedIn'));
      const userId = user?.id || user?._id;
      
      if (!userId) {
        console.error('No user ID found');
        return;
      }
      
      // Set default values for now
      setBalance(0);
      setRecentTransactions([]);
    } catch (error) {
      console.error('Failed to load user data');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('userLoggedIn');
    toast.success('Logged out successfully');
    navigate('/');
  };

  return (
    <div className="vip-auth-page">
      <div className="admin-navbar mb-4">
        <Container>
          <div className="d-flex justify-content-between align-items-center py-2">
            <span className="text-light fw-bold">1MINDEXCH - User Panel</span>
            <Nav.Link onClick={handleLogout} className="admin-nav-link">
              <i className="bi bi-box-arrow-right me-2"></i>Logout
            </Nav.Link>
          </div>
          <div className="row">
            <div className="col-12">
              <Nav className="justify-content-center mb-2">
                <Nav.Link className="admin-nav-link active">
                  <i className="bi bi-speedometer2 me-2"></i>Dashboard
                </Nav.Link>
                <Nav.Link as={Link} to="/User/New/Account" className="admin-nav-link">
                  <i className="bi bi-person-plus me-2"></i>New Account
                </Nav.Link>
                <Nav.Link as={Link} to="/User/View/Account" className="admin-nav-link">
                  <i className="bi bi-eye me-2"></i>View Account
                </Nav.Link>
                <Nav.Link as={Link} to="/User/Complain" className="admin-nav-link">
                  <i className="bi bi-chat-dots me-2"></i>Complain
                </Nav.Link>
              </Nav>
            </div>
            <div className="col-12">
              <Nav className="justify-content-center">
                <Nav.Link as={Link} to="/User/Deposit" className="admin-nav-link">
                  <i className="bi bi-plus-circle me-2"></i>Deposit
                </Nav.Link>
                <Nav.Link as={Link} to="/User/Withdraw" className="admin-nav-link">
                  <i className="bi bi-dash-circle me-2"></i>Withdraw
                </Nav.Link>
                <Nav.Link as={Link} to="/User/Deposit/History" className="admin-nav-link">
                  <i className="bi bi-clock-history me-2"></i>Deposit History
                </Nav.Link>
                <Nav.Link as={Link} to="/User/Withdraw/History" className="admin-nav-link">
                  <i className="bi bi-clock-history me-2"></i>Withdraw History
                </Nav.Link>
              </Nav>
            </div>
          </div>
        </Container>
      </div>
      
      <Container className="py-5">
        <Row className="mb-4">
          <Col>
            <div className="vip-auth-card text-center">
              <h2 className="vip-brand-title mb-2">Welcome, {userInfo.fullName}</h2>
              <p className="text-light">Registration Number: <span className="text-success fw-bold">{userInfo.regNumber || userInfo.id || 'N/A'}</span></p>
            </div>
          </Col>
        </Row>



        <Row className="mb-4">
          <Col>
            <div className="vip-auth-card text-center">
              <h4 className="text-light mb-4">Quick Actions</h4>
              <Row>
                <Col md={6}>
                  <Button className="vip-submit-btn w-100 mb-3" onClick={() => navigate('/User/New/Account')}>
                    <i className="bi bi-person-plus me-2"></i>Create New Account
                  </Button>
                </Col>
                <Col md={6}>
                  <Button className="vip-submit-btn w-100 mb-3" onClick={() => navigate('/User/View/Account')}>
                    <i className="bi bi-eye me-2"></i>View My Accounts
                  </Button>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </Container>
      <DashboardFooter />
    </div>
  );
}

export default UserDashboard;