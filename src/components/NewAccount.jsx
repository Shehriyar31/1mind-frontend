import { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Navbar, Nav } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import useAutoLogout from '../utils/useAutoLogout';

function NewAccount() {
  const [formData, setFormData] = useState({
    accountType: 'cricket-betting',
    platform: '',
    username: '',
    password: ''
  });
  const [exchanges, setExchanges] = useState([]);
  const navigate = useNavigate();
  
  // Auto logout after 5 minutes of inactivity
  useAutoLogout();

  useEffect(() => {
    loadExchanges();
  }, []);

  const loadExchanges = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/exchanges');
      const data = await response.json();
      setExchanges(data);
    } catch (error) {
      console.error('Failed to load exchanges');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('userLoggedIn');
    toast.success('Logged out successfully');
    navigate('/');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.platform) {
      toast.error('Please select a platform first');
      return;
    }
    if (!formData.username) {
      toast.error('Please enter a username');
      return;
    }
    
    try {
      const user = JSON.parse(localStorage.getItem('userLoggedIn'));
      const response = await fetch('http://localhost:5000/api/account-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          platform: formData.platform,
          username: formData.username,
          userId: user.id,
          userFullName: user.fullName
        })
      });
      
      if (response.ok) {
        toast.success('Your request has been submitted');
        setFormData({ accountType: 'cricket-betting', platform: '', username: '', password: '' });
      } else {
        toast.error('Failed to submit request');
      }
    } catch (error) {
      toast.error('Error submitting request');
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
                <Nav.Link className="admin-nav-link active">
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
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <div className="vip-auth-card">
              <div className="text-center mb-4">
                <h2 className="vip-brand-title">Account Request Form</h2>
                <p className="text-light">Submit your gaming account requirements</p>
              </div>
              
              <Form className="vip-form" onSubmit={handleSubmit}>
                <Row>
                  <Col md={12}>
                    <Form.Group className="mb-4">
                      <Form.Label className="vip-label">Platform/Site</Form.Label>
                      <Form.Select 
                        className="vip-input"
                        value={formData.platform}
                        onChange={(e) => setFormData({...formData, platform: e.target.value})}
                        style={{backgroundColor: '#2a2a2a', color: '#fff', border: '1px solid #444'}}
                        required
                      >
                        <option value="" style={{backgroundColor: '#2a2a2a', color: '#fff'}}>Select Platform</option>
                        {exchanges.map(exchange => {
                          const getExchangeIcon = (name) => {
                            const lowerName = name.toLowerCase();
                            if (lowerName.includes('bet365')) return '🎯';
                            if (lowerName.includes('betway')) return '🏆';
                            if (lowerName.includes('1xbet')) return '⭐';
                            if (lowerName.includes('dafabet')) return '🔥';
                            if (lowerName.includes('betfair')) return '💎';
                            if (lowerName.includes('bp')) return '🏏';
                            if (lowerName.includes('lg')) return '🏆';
                            if (lowerName.includes('asia')) return '🌏';
                            // Auto generate icon from first 2 letters
                            const firstTwo = name.substring(0, 2).toUpperCase();
                            return `🎲${firstTwo}`;
                          };
                          
                          return (
                            <option 
                              key={exchange.id} 
                              value={exchange.name}
                              style={{backgroundColor: '#2a2a2a', color: '#28a745'}}
                            >
                              {getExchangeIcon(exchange.name)} {exchange.name}
                            </option>
                          );
                        })}
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>
                
                {formData.platform && (
                  <Form.Group className="mb-4">
                    <Form.Label className="vip-label">Preferred Username</Form.Label>
                    <Form.Control 
                      type="text"
                      placeholder="Enter your preferred username"
                      className="vip-input"
                      value={formData.username}
                      onChange={(e) => setFormData({...formData, username: e.target.value})}
                      required
                    />
                  </Form.Group>
                )}
                
                <div className="text-center mb-4">
                  <Button type="submit" className="vip-submit-btn px-5 py-3">
                    <i className="bi bi-send me-2"></i>
                    Submit Request
                  </Button>
                </div>
                
                <div className="text-center">
                  <small className="text-muted">
                    <i className="bi bi-info-circle me-1"></i>
                    Our team will contact you within the selected timeframe
                  </small>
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
    </div>
  );
}

export default NewAccount;