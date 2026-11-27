import { FormEvent, useEffect, useRef, useState } from 'react';
import { Check, Image as ImageIcon, LogOut, Pencil, Trash2, Upload, Video, X } from 'lucide-react';
import { logoUrl } from '../data/siteData';
import { galleryApi, getToken, GalleryItem, mediaUrl, setToken } from '../lib/galleryApi';

function formatSize(bytes: number) {
  if (bytes > 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

function LoginForm({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { token } = await galleryApi.login(password);
      setToken(token);
      onLogin();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="admin-login-wrap">
      <form className="admin-login" onSubmit={submit}>
        <img src={logoUrl} alt="Pandari Holidays" />
        <h1>Admin Login</h1>
        <p>Enter the admin password to manage the gallery.</p>
        <input
          type="password"
          className="admin-input"
          placeholder="Admin password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoFocus
          required
        />
        {error && <div className="admin-error">{error}</div>}
        <button className="admin-btn primary" type="submit" disabled={busy}>
          {busy ? 'Checking…' : 'Login'}
        </button>
      </form>
    </div>
  );
}

function ItemCard({
  item,
  onDelete,
  onUpdate,
}: {
  item: GalleryItem;
  onDelete: (item: GalleryItem) => void;
  onUpdate: (item: GalleryItem, title: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(item.title);

  return (
    <div className="admin-card">
      <div className="admin-card-media">
        {item.type === 'image' ? (
          <img src={mediaUrl(item)} alt={item.title} loading="lazy" />
        ) : (
          <video src={mediaUrl(item)} controls preload="metadata" playsInline />
        )}
        <span className="admin-badge">
          {item.type === 'image' ? <ImageIcon size={12} /> : <Video size={12} />} {item.type}
        </span>
      </div>
      <div className="admin-card-body">
        {editing ? (
          <div className="admin-edit-row">
            <input className="admin-input small" value={title} onChange={(e) => setTitle(e.target.value)} />
            <button
              className="admin-icon-btn"
              aria-label="Save"
              onClick={() => {
                onUpdate(item, title);
                setEditing(false);
              }}
            >
              <Check size={16} />
            </button>
            <button
              className="admin-icon-btn"
              aria-label="Cancel"
              onClick={() => {
                setTitle(item.title);
                setEditing(false);
              }}
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          <strong title={item.title}>{item.title}</strong>
        )}
        <small>
          {formatSize(item.size)} · {new Date(item.createdAt).toLocaleDateString()}
        </small>
        <div className="admin-card-actions">
          <button className="admin-btn ghost" onClick={() => setEditing(true)}>
            <Pencil size={14} /> Rename
          </button>
          <button className="admin-btn danger" onClick={() => onDelete(item)}>
            <Trash2 size={14} /> Delete
          </button>
        </div>
      </div>
    </div>
  );
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [title, setTitle] = useState('');
  const [progress, setProgress] = useState<number | null>(null);
  const [message, setMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [filter, setFilter] = useState<'all' | 'image' | 'video'>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleAuthError = (err: unknown) => {
    if ((err as { status?: number }).status === 401) {
      setToken(null);
      onLogout();
      return true;
    }
    return false;
  };

  useEffect(() => {
    galleryApi
      .list()
      .then(setItems)
      .catch(() => setMessage({ type: 'err', text: 'Could not load gallery' }));
  }, []);

  const doUpload = async (e: FormEvent) => {
    e.preventDefault();
    if (!files.length) return;
    setMessage(null);
    setProgress(0);
    try {
      const created = await galleryApi.upload(files, title, '', setProgress);
      setItems((prev) => [...created, ...prev]);
      setFiles([]);
      setTitle('');
      if (inputRef.current) inputRef.current.value = '';
      setMessage({ type: 'ok', text: `${created.length} file(s) uploaded` });
    } catch (err) {
      if (!handleAuthError(err)) setMessage({ type: 'err', text: (err as Error).message });
    } finally {
      setProgress(null);
    }
  };

  const doDelete = async (item: GalleryItem) => {
    if (!window.confirm(`Delete "${item.title}"? This cannot be undone.`)) return;
    try {
      await galleryApi.remove(item.id);
      setItems((prev) => prev.filter((i) => i.id !== item.id));
    } catch (err) {
      if (!handleAuthError(err)) setMessage({ type: 'err', text: (err as Error).message });
    }
  };

  const doUpdate = async (item: GalleryItem, newTitle: string) => {
    try {
      const updated = await galleryApi.update(item.id, { title: newTitle });
      setItems((prev) => prev.map((i) => (i.id === item.id ? updated : i)));
    } catch (err) {
      if (!handleAuthError(err)) setMessage({ type: 'err', text: (err as Error).message });
    }
  };

  const visible = filter === 'all' ? items : items.filter((i) => i.type === filter);
  const imageCount = items.filter((i) => i.type === 'image').length;

  return (
    <div className="admin-shell">
      <header className="admin-top">
        <div className="admin-top-inner">
          <div className="admin-brand">
            <img src={logoUrl} alt="" /> Pandari Holidays <span>Admin</span>
          </div>
          <div className="admin-top-actions">
            <a className="admin-btn ghost" href="/gallery" target="_blank" rel="noreferrer">
              View gallery
            </a>
            <button
              className="admin-btn ghost"
              onClick={() => {
                setToken(null);
                onLogout();
              }}
            >
              <LogOut size={15} /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="admin-main">
        <section className="admin-panel">
          <h2>Upload photos &amp; videos</h2>
          <form className="admin-upload" onSubmit={doUpload}>
            <label className="admin-drop">
              <Upload size={28} />
              <span>
                {files.length
                  ? `${files.length} file(s) selected`
                  : 'Click to choose images or videos (max 100 MB each, 20 at a time)'}
              </span>
              <input
                ref={inputRef}
                type="file"
                accept="image/*,video/*"
                multiple
                onChange={(e) => setFiles(Array.from(e.target.files || []))}
              />
            </label>
            {files.length > 0 && (
              <ul className="admin-file-list">
                {files.map((f) => (
                  <li key={f.name + f.size}>
                    {f.type.startsWith('video') ? <Video size={14} /> : <ImageIcon size={14} />} {f.name}{' '}
                    <small>({formatSize(f.size)})</small>
                  </li>
                ))}
              </ul>
            )}
            <input
              className="admin-input"
              placeholder="Title / caption (optional — file name is used if empty)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            {progress !== null && (
              <div className="admin-progress">
                <div style={{ width: `${progress}%` }} />
                <span>{progress < 100 ? `Uploading ${progress}%` : 'Saving to database…'}</span>
              </div>
            )}
            <button className="admin-btn primary" type="submit" disabled={!files.length || progress !== null}>
              <Upload size={16} /> Upload
            </button>
          </form>
          {message && <div className={message.type === 'ok' ? 'admin-success' : 'admin-error'}>{message.text}</div>}
        </section>

        <section className="admin-panel">
          <div className="admin-list-head">
            <h2>
              Gallery <small>({imageCount} photos · {items.length - imageCount} videos)</small>
            </h2>
            <div className="filter-tabs" style={{ margin: 0 }}>
              {(['all', 'image', 'video'] as const).map((f) => (
                <button
                  key={f}
                  className={`filter-tab ${filter === f ? 'active' : ''}`}
                  onClick={() => setFilter(f)}
                >
                  {f === 'all' ? 'All' : f === 'image' ? 'Photos' : 'Videos'}
                </button>
              ))}
            </div>
          </div>
          {visible.length === 0 ? (
            <p className="gallery-empty">Nothing here yet.</p>
          ) : (
            <div className="admin-grid">
              {visible.map((item) => (
                <ItemCard key={item.id} item={item} onDelete={doDelete} onUpdate={doUpdate} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export function AdminPage() {
  const [state, setState] = useState<'checking' | 'login' | 'ready'>(getToken() ? 'checking' : 'login');

  useEffect(() => {
    document.title = 'Admin | Pandari Holidays';
    let meta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'robots';
      document.head.appendChild(meta);
    }
    meta.content = 'noindex, nofollow';

    if (getToken()) {
      galleryApi
        .verify()
        .then(() => setState('ready'))
        .catch(() => {
          setToken(null);
          setState('login');
        });
    }
  }, []);

  if (state === 'checking') return <div className="admin-login-wrap">Loading…</div>;
  if (state === 'login') return <LoginForm onLogin={() => setState('ready')} />;
  return <Dashboard onLogout={() => setState('login')} />;
}
