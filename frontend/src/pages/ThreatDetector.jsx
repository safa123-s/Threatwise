import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  MessageSquareWarning,
  Link2,
  QrCode,
  Upload,
  Camera,
  RotateCcw,
  ScanSearch,
  AlertTriangle,
  FileCheck2,
} from 'lucide-react';
import PlaceholderNotice from '../components/PlaceholderNotice';
import './ThreatDetector.css';

const TABS = [
  {
    id: 'message',
    title: 'Scam Message Detector',
    subtitle: 'Paste SMS, email, or chat text',
    icon: MessageSquareWarning,
  },
  {
    id: 'url',
    title: 'Fake URL Detector',
    subtitle: 'Inspect suspicious website links',
    icon: Link2,
  },
  {
    id: 'qr',
    title: 'Fake QR Code Detector',
    subtitle: 'Upload or scan a QR code image',
    icon: QrCode,
  },
];

export default function ThreatDetector() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab');
  const validInitialTab = TABS.some((t) => t.id === initialTab) ? initialTab : 'message';

  const [activeTab, setActiveTab] = useState(validInitialTab);

  // Local UI input states only — NO detection or parsing logic is performed.
  const [messageInput, setMessageInput] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [qrFileName, setQrFileName] = useState('');
  const [qrPreviewUrl, setQrPreviewUrl] = useState('');

  // Tracks whether the user clicked the placeholder submit button for UI preview.
  const [submittedTab, setSubmittedTab] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const paramTab = searchParams.get('tab');
    if (paramTab && TABS.some((t) => t.id === paramTab)) {
      setActiveTab(paramTab);
    }
  }, [searchParams]);

  useEffect(() => {
    return () => {
      if (qrPreviewUrl) {
        URL.revokeObjectURL(qrPreviewUrl);
      }
    };
  }, [qrPreviewUrl]);

  function handleTabChange(tabId) {
    setActiveTab(tabId);
    setSubmittedTab(null);
    setSearchParams({ tab: tabId });
  }

  function handlePlaceholderSubmit(e) {
    e.preventDefault();
    setSubmittedTab(activeTab);
  }

  function handleQrFileSelect(file) {
    if (!file) return;
    if (qrPreviewUrl) {
      URL.revokeObjectURL(qrPreviewUrl);
    }
    setQrFileName(file.name);
    if (file.type.startsWith('image/')) {
      setQrPreviewUrl(URL.createObjectURL(file));
    } else {
      setQrPreviewUrl('');
    }
    setSubmittedTab(null);
  }

  function handleClear() {
    if (activeTab === 'message') setMessageInput('');
    if (activeTab === 'url') setUrlInput('');
    if (activeTab === 'qr') {
      if (qrPreviewUrl) URL.revokeObjectURL(qrPreviewUrl);
      setQrFileName('');
      setQrPreviewUrl('');
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
    setSubmittedTab(null);
  }

  const currentTabInfo = TABS.find((t) => t.id === activeTab) || TABS[0];

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="page-header">
          <div className="page-header-copy">
            <span className="page-eyebrow" style={{ color: 'var(--color-teal)' }}>
              Independent Safety Tools
            </span>
            <h1 className="page-title">Threat Detector</h1>
            <p className="page-subtitle">
              Separate from the gaming system. Using these tools awards 0 points and does
              not consume daily lives.
            </p>
          </div>
          <span className="badge badge-teal">0 pts · No Lives Used</span>
        </div>

        {/* Mandatory Uncertainty Notice (Section 5) */}
        <div style={{ marginBottom: '1.25rem' }}>
          <PlaceholderNotice
            variant="warning"
            title="Important: Checks do not guarantee safety"
          >
            A message, URL, or QR code passing basic checks does <strong>not</strong>{' '}
            guarantee that it is safe. Always verify the sender and destination
            independently before clicking, sharing personal details, or making payments.
          </PlaceholderNotice>
        </div>

        {/* Tool Tabs */}
        <div className="detector-tabs" role="tablist" aria-label="Threat detection tools">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`detector-tab${isActive ? ' active' : ''}`}
                onClick={() => handleTabChange(tab.id)}
              >
                <div className="detector-tab-icon">
                  <Icon size={20} />
                </div>
                <div>
                  <strong>{tab.title}</strong>
                  <span>{tab.subtitle}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Input & Result Placeholder Workspace */}
        <div className="detector-workspace">
          {/* Left: Input Card */}
          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">{currentTabInfo.title}</h2>
                <p className="card-description">
                  UI input form only — analysis module is not yet implemented.
                </p>
              </div>
              <span className="badge badge-locked">UI Shell</span>
            </div>

            <form onSubmit={handlePlaceholderSubmit}>
              {activeTab === 'message' && (
                <div className="form-group">
                  <label className="form-label" htmlFor="scam-message-input">
                    Enter or paste suspicious message
                  </label>
                  <textarea
                    id="scam-message-input"
                    className="form-textarea"
                    rows={7}
                    placeholder="Paste an SMS, email, WhatsApp message, or social media DM here..."
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                  />
                  <span className="form-hint">
                    Characters entered: {messageInput.length} (not analyzed in UI prototype)
                  </span>
                </div>
              )}

              {activeTab === 'url' && (
                <div className="form-group">
                  <label className="form-label" htmlFor="fake-url-input">
                    Enter website URL to inspect
                  </label>
                  <input
                    id="fake-url-input"
                    type="text"
                    className="form-input"
                    placeholder="https://example.com/login"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                  />
                  <span className="form-hint">
                    Do not open suspicious links directly. URL pattern checking will be
                    connected via the backend module.
                  </span>
                </div>
              )}

              {activeTab === 'qr' && (
                <div className="form-group">
                  <label className="form-label">Upload or scan QR code image</label>
                  <div
                    className="qr-dropzone"
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      handleQrFileSelect(e.dataTransfer.files?.[0]);
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        fileInputRef.current?.click();
                      }
                    }}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={(e) => handleQrFileSelect(e.target.files?.[0])}
                    />

                    {qrPreviewUrl ? (
                      <>
                        <img
                          src={qrPreviewUrl}
                          alt="Selected QR code preview"
                          className="qr-preview-img"
                        />
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                            fontSize: '0.88rem',
                            fontWeight: 600,
                            color: 'var(--color-teal)',
                          }}
                        >
                          <FileCheck2 size={16} />
                          {qrFileName}
                        </span>
                        <span className="form-hint">
                          Preview only — QR decoding is not implemented yet.
                        </span>
                      </>
                    ) : (
                      <>
                        <div
                          style={{
                            width: '50px',
                            height: '50px',
                            borderRadius: '14px',
                            background: 'var(--color-surface)',
                            border: '1px solid var(--color-border)',
                            display: 'grid',
                            placeItems: 'center',
                            color: 'var(--color-teal)',
                          }}
                        >
                          <Upload size={22} />
                        </div>
                        <strong style={{ fontSize: '0.94rem' }}>
                          Click to upload or drag &amp; drop a QR image
                        </strong>
                        <span className="form-hint">
                          PNG, JPG, or WEBP (displayed locally; not decoded)
                        </span>
                      </>
                    )}
                  </div>

                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled
                    style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}
                  >
                    <Camera size={15} />
                    Scan with Camera (Coming Soon)
                  </button>
                </div>
              )}

              <div className="detector-actions">
                <button type="submit" className="btn btn-teal">
                  <ScanSearch size={17} />
                  {activeTab === 'message'
                    ? 'Analyze Message'
                    : activeTab === 'url'
                    ? 'Check URL'
                    : 'Inspect QR Code'}
                </button>
                <button type="button" className="btn btn-secondary" onClick={handleClear}>
                  <RotateCcw size={15} />
                  Clear
                </button>
              </div>
            </form>
          </div>

          {/* Right: Analysis Result Placeholder Panel */}
          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Analysis Result Panel</h2>
                <p className="card-description">
                  Placeholder layout for future backend output
                </p>
              </div>
              <AlertTriangle size={18} color="var(--color-warning)" />
            </div>

            {submittedTab === activeTab ? (
              <div style={{ marginBottom: '1rem' }}>
                <PlaceholderNotice variant="info" title="Detection module not connected">
                  No real check was run on your input. Connect this button to{' '}
                  <code>/api/detector/{activeTab}</code> in Flask when ready.
                </PlaceholderNotice>
              </div>
            ) : null}

            <div className="result-panel-placeholder">
              <div className="result-slot">
                <span className="result-slot-label">Assessment Status</span>
                <p className="result-slot-value">
                  {submittedTab === activeTab
                    ? 'Awaiting backend detection engine (no verdict generated).'
                    : 'Submit an input to preview where the risk assessment will appear.'}
                </p>
              </div>

              {activeTab === 'qr' && (
                <div className="result-slot">
                  <span className="result-slot-label">Extracted QR Content</span>
                  <p className="result-slot-value">
                    Decoded destination URL or text will be displayed here before opening.
                  </p>
                </div>
              )}

              <div className="result-slot">
                <span className="result-slot-label">Suspicious Indicators</span>
                <p className="result-slot-value">
                  {activeTab === 'message' &&
                    'Detected urgency phrases, impersonation signals, or unusual requests will list here.'}
                  {activeTab === 'url' &&
                    'Suspicious domain patterns, typosquatting clues, or redirect checks will list here.'}
                  {activeTab === 'qr' &&
                    'Destination URL pattern checks and warnings will list here.'}
                </p>
              </div>

              <div className="result-slot">
                <span className="result-slot-label">Safety Recommendations</span>
                <p className="result-slot-value">
                  Clear next-step guidance and verification reminders will appear here,
                  alongside the uncertainty disclaimer.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
