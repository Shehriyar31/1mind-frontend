import { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Nav } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import useAutoLogout from '../utils/useAutoLogout';
import DashboardFooter from './DashboardFooter';

function UserComplain() {
  const [complainData, setComplainData] = useState({
    accountUsername: '',
    message: ''
  });
  const navigate = useNavigate();
  
  useAutoLogout();

  const handleLogout = () => {
    localStorage.removeItem('userLoggedIn');
    toast.success('Logged out successfully');
    navigate('/');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const user = JSON.parse(localStorage.getItem('userLoggedIn'));
      const response = await fetch('http://localhost:5000/api/complaints', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          accountUsername: complainData.accountUsername,
          message: complainData.message,
          userId: user.id,
          userFullName: user.fullName
        })
      });
      
      if (response.ok) {
        toast.success('Complaint submitted successfully!');
        setComplainData({ accountUsername: '', message: '' });
      } else {
        toast.error('Failed to submit complaint');
      }
    } catch (error) {
      toast.error('Error submitting complaint');
    }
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
                <Nav.Link as={Link} to="/User/Dashboard" className="admin-nav-link">
                  <i className="bi bi-speedometer2 me-2"></i>Dashboard
                </Nav.Link>
                <Nav.Link as={Link} to="/User/New/Account" className="admin-nav-link">
                  <i className="bi bi-person-plus me-2"></i>New Account
                </Nav.Link>
                <Nav.Link as={Link} to="/User/View/Account" className="admin-nav-link">
                  <i className="bi bi-eye me-2"></i>View Account
                </Nav.Link>
                <Nav.Link className="admin-nav-link active">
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
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <div className="vip-auth-card">
              <div className="text-center mb-4">
                <h2 className="vip-brand-title">Submit Complaint</h2>
                <p className="text-light">Let us know about your concerns</p>
              </div>
              
              <Form className="vip-form" onSubmit={handleSubmit}>
                <Form.Group className="mb-4">
                  <Form.Label className="vip-label">Account Username</Form.Label>
                  <Form.Control 
                    type="text"
                    placeholder="Enter your account username"
                    className="vip-input"
                    value={complainData.accountUsername}
                    onChange={(e) => setComplainData({...complainData, accountUsername: e.target.value})}
                    required
                  />
                </Form.Group>
                

                
                <Form.Group className="mb-4">
                  <Form.Label className="vip-label">Message</Form.Label>
                  <Form.Control 
                    as="textarea"
                    rows={5}
                    placeholder="Describe your complaint in detail..."
                    className="vip-input"
                    value={complainData.message}
                    onChange={(e) => setComplainData({...complainData, message: e.target.value})}
                    required
                  />
                </Form.Group>
                
                <div className="text-center mb-4">
                  <Button type="submit" className="vip-submit-btn px-5 py-3">
                    <i className="bi bi-send me-2"></i>
                    Submit Complaint
                  </Button>
                </div>
                
                <div className="text-center">
                  <Button variant="outline-light" onClick={() => navigate('/User/Dashboard')}>
                    <i className="bi bi-arrow-left me-2"></i>Back to Dashboard
                  </Button>
                </div>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
      <DashboardFooter />
    </div>
  );
}

export default UserComplain;