import TopicSearch from './components/TopicSearch.jsx';

function App() {
  return (
    <main style={styles.main}>
      <section style={styles.section}>
        <header style={styles.header}>
          <h1 style={styles.title}>Catalogue Topics</h1>
          <p style={styles.subtitle}>
            Browse and discover topics by filtering through the catalogue search.
          </p>
        </header>
        <TopicSearch />
      </section>
    </main>
  );
}

const styles = {
  main: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #f7faff 0%, #eef3ff 50%, #ffffff 100%)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '32px 16px',
    fontFamily: '"Segoe UI", Arial, sans-serif',
    color: '#1f2937',
  },
  section: {
    width: '100%',
    maxWidth: '720px',
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    boxShadow: '0 12px 40px rgba(15, 23, 42, 0.12)',
    padding: '40px 48px',
  },
  header: {
    marginBottom: '32px',
    textAlign: 'center',
  },
  title: {
    fontSize: '2rem',
    margin: '0 0 12px',
    fontWeight: 700,
    letterSpacing: '-0.02em',
  },
  subtitle: {
    margin: 0,
    fontSize: '1rem',
    color: '#4b5563',
  },
};

export default App;
