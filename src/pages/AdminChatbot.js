import React, { useState, useMemo, useCallback } from 'react';
import { useToast } from '../components/Toast';
import Modal from '../components/Modal';
import SearchInput from '../components/SearchInput';
import useLocalStorage from '../hooks/useLocalStorage';
import './AdminChatbot.css';

const STATUS_CONFIG = {
  Active: { color: '#10b981', bg: '#d1fae5' },
  Resolved: { color: '#3b82f6', bg: '#dbeafe' },
  Pending: { color: '#f59e0b', bg: '#fef3c7' },
};

const INITIAL_CONVERSATIONS = [
  { id: 1, client: 'Juan dela Cruz', email: 'juan@email.com', lastMessage: 'When will my photos be ready?', timestamp: '2024-06-15 2:30 PM', status: 'Active', messages: 8 },
  { id: 2, client: 'Maria Santos', email: 'maria@email.com', lastMessage: 'Can I reschedule my booking?', timestamp: '2024-06-14 11:00 AM', status: 'Resolved', messages: 12 },
  { id: 3, client: 'Ana Garcia', email: 'ana@email.com', lastMessage: 'Custom package pricing', timestamp: '2024-06-13 3:45 PM', status: 'Active', messages: 5 },
  { id: 4, client: 'Roberto Santos', email: 'roberto@email.com', lastMessage: 'Thank you for the help!', timestamp: '2024-06-12 4:20 PM', status: 'Resolved', messages: 15 },
  { id: 5, client: 'Sofía Reyes', email: 'sofia@email.com', lastMessage: 'Do you offer video services?', timestamp: '2024-06-11 9:15 AM', status: 'Pending', messages: 3 },
];

const INITIAL_RESPONSES = [
  { id: 1, topic: 'Photography Packages', response: 'We offer various packages starting from ₱3,500 to ₱30,000. Our packages include Royal, Elegance, Classic, and Memories. Each package offers different coverage hours and deliverables.', keywords: ['package', 'pricing', 'cost', 'price'] },
  { id: 2, topic: 'Booking Process', response: 'To book an appointment, please visit our booking page or contact us directly. We require a 50% down payment to secure your date. The remaining balance is due on or before the event date.', keywords: ['book', 'booking', 'reserve', 'reservation', 'deposit'] },
  { id: 3, topic: 'Payment Terms', response: 'We accept various payment methods including cash, credit/debit cards, GCash, and bank transfers. A 50% down payment is required to confirm your booking.', keywords: ['payment', 'pay', 'gcash', 'card', 'cash', 'transfer'] },
  { id: 4, topic: 'Photo Delivery', response: 'Edited photos are typically delivered within 2-4 weeks after the event. Rush delivery is available for an additional fee. Photos are delivered via online gallery for easy downloading and sharing.', keywords: ['delivery', 'photos', 'when', 'ready', 'receive'] },
  { id: 5, topic: 'Cancellation Policy', response: 'Cancellations made 30 days or more before the event receive a full refund of the down payment. Cancellations within 30 days are non-refundable but may be credited toward a future booking.', keywords: ['cancel', 'cancellation', 'refund', 'reschedule'] },
  { id: 6, topic: 'Equipment & Services', response: 'We use professional-grade equipment including Canon and Sony cameras. Services include photography, videography, photo editing, and album design. Additional services like drone photography are available upon request.', keywords: ['equipment', 'camera', 'drone', 'video', 'service'] },
];

const AdminChatbot = () => {
  const { addToast } = useToast();
  
  const [conversations, setConversations] = useLocalStorage('snapsmart_conversations', INITIAL_CONVERSATIONS);
  const [responses, setResponses] = useLocalStorage('snapsmart_responses', INITIAL_RESPONSES);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [showResponseModal, setShowResponseModal] = useState(false);
  const [editingResponse, setEditingResponse] = useState(null);
  const [formData, setFormData] = useState({ topic: '', response: '', keywords: '' });

  // Filtered conversations
  const filteredConversations = useMemo(() => {
    return conversations.filter(conv => {
      const matchesSearch = searchTerm === '' || 
        conv.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
        conv.lastMessage.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'All' || conv.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [conversations, searchTerm, statusFilter]);

  // Statistics
  const stats = useMemo(() => ({
    total: conversations.length,
    active: conversations.filter(c => c.status === 'Active').length,
    resolved: conversations.filter(c => c.status === 'Resolved').length,
    pending: conversations.filter(c => c.status === 'Pending').length,
    totalResponses: responses.length,
  }), [conversations, responses]);

  // Handlers
  const handleStatusChange = useCallback((convId, newStatus) => {
    setConversations(prev => prev.map(c => 
      c.id === convId ? { ...c, status: newStatus } : c
    ));
    addToast(`Conversation status updated to ${newStatus}`, 'info');
  }, [setConversations, addToast]);

  const handleSelectConversation = useCallback((conv) => {
    setSelectedConversation(conv);
  }, []);

  const handleSaveResponse = useCallback(() => {
    if (!formData.topic || !formData.response) {
      addToast('Please fill in all required fields', 'error');
      return;
    }

    if (editingResponse) {
      setResponses(prev => prev.map(r => 
        r.id === editingResponse.id 
          ? { ...r, topic: formData.topic, response: formData.response, keywords: formData.keywords.split(',').map(k => k.trim()) }
          : r
      ));
      addToast('Response updated successfully', 'success');
    } else {
      const newResponse = {
        id: Math.max(...responses.map(r => r.id), 0) + 1,
        topic: formData.topic,
        response: formData.response,
        keywords: formData.keywords.split(',').map(k => k.trim()),
      };
      setResponses(prev => [...prev, newResponse]);
      addToast('Response added successfully', 'success');
    }

    setShowResponseModal(false);
    setFormData({ topic: '', response: '', keywords: '' });
    setEditingResponse(null);
  }, [formData, editingResponse, responses, setResponses, addToast]);

  const handleEditResponse = useCallback((response) => {
    setEditingResponse(response);
    setFormData({
      topic: response.topic,
      response: response.response,
      keywords: response.keywords.join(', '),
    });
    setShowResponseModal(true);
  }, []);

  const handleDeleteResponse = useCallback((responseId) => {
    setResponses(prev => prev.filter(r => r.id !== responseId));
    addToast('Response deleted', 'info');
  }, [setResponses, addToast]);

  const getStatusStyle = useCallback((status) => {
    const config = STATUS_CONFIG[status] || STATUS_CONFIG.Pending;
    return { backgroundColor: config.bg, color: config.color };
  }, []);

  const formatRelativeTime = useCallback((dateString) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffMs = now - date;
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffHours / 24);

    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return dateString;
  }, []);

  return (
    <div className="admin-chatbot">
      <div className="page-header">
        <div>
          <h1>Chatbot Management</h1>
          <p>Manage AI chatbot conversations and responses</p>
        </div>
        <button className="btn-primary" onClick={() => { setEditingResponse(null); setFormData({ topic: '', response: '', keywords: '' }); setShowResponseModal(true); }}>
          + Add Response
        </button>
      </div>

      {/* Statistics */}
      <div className="chatbot-stats">
        <div className="stat-card">
          <span className="stat-value">{stats.total}</span>
          <span className="stat-label">Total Conversations</span>
        </div>
        <div className="stat-card active">
          <span className="stat-value">{stats.active}</span>
          <span className="stat-label">Active Chats</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{stats.pending}</span>
          <span className="stat-label">Pending</span>
        </div>
        <div className="stat-card resolved">
          <span className="stat-value">{stats.resolved}</span>
          <span className="stat-label">Resolved</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{stats.totalResponses}</span>
          <span className="stat-label">Predefined Responses</span>
        </div>
      </div>

      <div className="chatbot-container">
        {/* Conversations Panel */}
        <div className="conversations-section">
          <div className="section-header">
            <h2>Recent Conversations</h2>
            <div className="filter-buttons">
              {['All', 'Active', 'Pending', 'Resolved'].map(status => (
                <button
                  key={status}
                  className={`filter-btn ${statusFilter === status ? 'active' : ''}`}
                  onClick={() => setStatusFilter(status)}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
          
          <div className="search-wrapper">
            <SearchInput
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Search conversations..."
            />
          </div>

          <div className="conversations-list">
            {filteredConversations.map(conv => (
              <div 
                key={conv.id} 
                className={`conversation-item ${selectedConversation?.id === conv.id ? 'selected' : ''}`}
                onClick={() => handleSelectConversation(conv)}
              >
                <div className="conv-avatar">{conv.client.charAt(0).toUpperCase()}</div>
                <div className="conv-content">
                  <div className="conv-header">
                    <h4>{conv.client}</h4>
                    <span className="conv-status" style={getStatusStyle(conv.status)}>
                      {conv.status}
                    </span>
                  </div>
                  <p className="conv-message">{conv.lastMessage}</p>
                  <div className="conv-meta">
                    <span className="timestamp">{formatRelativeTime(conv.timestamp)}</span>
                    <span className="msg-count">{conv.messages} messages</span>
                  </div>
                </div>
              </div>
            ))}
            {filteredConversations.length === 0 && (
              <div className="no-conversations">No conversations found</div>
            )}
          </div>
        </div>

        {/* Predefined Responses Panel */}
        <div className="responses-section">
          <h2>Predefined Responses</h2>
          <div className="responses-list">
            {responses.map(resp => (
              <div key={resp.id} className="response-item">
                <div className="response-header">
                  <h4>{resp.topic}</h4>
                  <div className="response-actions">
                    <button 
                      className="btn-edit" 
                      onClick={() => handleEditResponse(resp)}
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button 
                      className="btn-delete" 
                      onClick={() => handleDeleteResponse(resp.id)}
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
                <p className="response-text">{resp.response}</p>
                {resp.keywords && resp.keywords.length > 0 && (
                  <div className="response-keywords">
                    <span className="keyword-label">Keywords:</span>
                    {resp.keywords.map((keyword, idx) => (
                      <span key={idx} className="keyword-tag">{keyword}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add/Edit Response Modal */}
      <Modal
        isOpen={showResponseModal}
        onClose={() => { setShowResponseModal(false); setEditingResponse(null); setFormData({ topic: '', response: '', keywords: '' }); }}
        title={editingResponse ? 'Edit Response' : 'Add New Response'}
        size="large"
        footer={
          <>
            <button className="btn-cancel" onClick={() => { setShowResponseModal(false); setEditingResponse(null); }}>Cancel</button>
            <button className="btn-submit" onClick={handleSaveResponse}>
              {editingResponse ? 'Update Response' : 'Add Response'}
            </button>
          </>
        }
      >
        <div className="response-form">
          <div className="form-group">
            <label>Topic *</label>
            <input
              type="text"
              value={formData.topic}
              onChange={(e) => setFormData(prev => ({ ...prev, topic: e.target.value }))}
              placeholder="e.g., Photography Packages"
            />
          </div>
          <div className="form-group">
            <label>Response *</label>
            <textarea
              value={formData.response}
              onChange={(e) => setFormData(prev => ({ ...prev, response: e.target.value }))}
              placeholder="Enter the chatbot response..."
              rows="5"
            />
          </div>
          <div className="form-group">
            <label>Keywords (comma-separated)</label>
            <input
              type="text"
              value={formData.keywords}
              onChange={(e) => setFormData(prev => ({ ...prev, keywords: e.target.value }))}
              placeholder="e.g., package, pricing, cost, price"
            />
            <small>These keywords help match user queries to this response</small>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AdminChatbot;