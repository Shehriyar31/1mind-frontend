import { useState, useEffect } from 'react';
import { Container, Row, Col, Table, Badge, Navbar, Nav, Button } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';

function UserWithdrawHistory() {
  const [withdrawHistory, setWithdrawHistory] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem('userLoggedIn');
    if (!user) {
      navigate('/Users/Login');
    } else {
      loadWithdrawHistory();
    }
  }, [navigate]);

  const loadWithdrawHistory = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('userLoggedIn'));
      const response = await fetch('http://localhost:5000/api/withdraw-requests');
      const data = await response.json();
      const userWithdraws = data.filter(withdraw => withdraw.userId === user.id);
      setWithdrawHistory(userWithdraws);
    } catch (error) {
      console.error('Failed to load withdraw history');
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
                <Nav.Link as={Link} to="/User/Dashboard" className="admin-nav-link">
                  <i className="bi bi-speedometer2 me-2"></i>Dashboard
                </Nav.Link>
                <Nav.Link as={Link} to="/User/New/Account" className="admin-nav-link">
                  <i className="bi bi-person-plus me-2"></i>New Account
                </Nav.Link>
                <Nav.Link as={Link} to="/User/View/Account" className="admin-nav-link">
                  <i className="bi bi-eye me-2"></i>View Account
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
                <Nav.Link className="admin-nav-link active">
                  <i className="bi bi-clock-history me-2"></i>Withdraw History
                </Nav.Link>
              </Nav>
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-5">
        <Row>
          <Col>
            <div className="vip-auth-card">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="vip-brand-title mb-0">My Withdraw History</h2>
                <Button className="vip-submit-btn" onClick={loadWithdrawHistory}>
                  <i className="bi bi-arrow-clockwise me-2"></i>Refresh
                </Button>
              </div>
              
              <Table responsive variant="dark">
                <thead>
                  <tr>
                    <th>Platform</th>
                    <th>Account Username</th>
                    <th>Amount</th>
                    <th>Bank Details</th>
                    <th>Status</th>
                    <th>Date & Time</th>
                  </tr>
                </thead>
                <tbody>
                  {withdrawHistory.map(withdraw => (
                    <tr key={withdraw.id}>
                      <td>{withdraw.platform}</td>
                      <td><span className="text-info">{withdraw.accountUsername || 'N/A'}</span></td>
                      <td>PKR {withdraw.amount}</td>
                      <td>
                        <small>
                          <strong>{withdraw.bankName}</strong><br/>
                          {withdraw.accountNumber}<br/>
                          {withdraw.accountTitle}
                        </small>
                      </td>
                      <td>
                        <Badge bg={withdraw.status === 'approved' ? 'success' : withdraw.status === 'pending' ? 'warning' : 'danger'}>
                          {withdraw.status}
                        </Badge>
                      </td>
                      <td>
                        {new Date(withdraw.createdAt).toLocaleDateString()}<br/>
                        <small className="text-muted">{new Date(withdraw.createdAt).toLocaleTimeString('en-US', {hour12: false})}</small>
                      </td>
                    </tr>
                  ))}
                  {withdrawHistory.length === 0 && (
                    <tr>
                      <td colSpan="6" className="text-center text-muted">No withdraw history found</td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default UserWithdrawHistory;