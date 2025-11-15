import { useEffect, useMemo, useState } from 'react';

const TOPICS = [
  { id: 1, name: 'Thermodynamics', category: 'Physics' },
  { id: 2, name: 'Photosynthesis', category: 'Biology' },
  { id: 3, name: 'World War II', category: 'History' },
  { id: 4, name: 'Differential Equations', category: 'Mathematics' },
  { id: 5, name: 'Cloud Computing', category: 'Computer Science' },
  { id: 6, name: 'Organic Chemistry', category: 'Chemistry' },
];

function TopicSearch() {
  const [query, setQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (!query) {
      setIsTyping(false);
      return undefined;
    }

    setIsTyping(true);

    const timeout = setTimeout(() => {
      setIsTyping(false);
    }, 420);

    return () => clearTimeout(timeout);
  }, [query]);

  const filteredTopics = useMemo(() => {
    const normalisedQuery = query.trim().toLowerCase();

    if (!normalisedQuery) {
      return TOPICS;
    }

    return TOPICS.filter((topic) =>
      topic.name.toLowerCase().includes(normalisedQuery)
    );
  }, [query]);

  return (
    <div
      className={`topic-search-wrapper${isTyping ? ' typing' : ''}`}
      style={styles.wrapper}
    >
      <label htmlFor="topic-search" style={styles.label}>
        Search topics
      </label>
      <input
        id="topic-search"
        type="text"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Type to filter by topic name..."
        className="topic-search-input"
        style={styles.input}
      />

      <div className="topic-card-grid" style={styles.cardsContainer}>
        {filteredTopics.length === 0 ? (
          <p className="topic-empty-state" style={styles.emptyState}>
            No topics found.
          </p>
        ) : (
          filteredTopics.map((topic, index) => (
            <article
              key={topic.id}
              className="topic-card"
              style={{
                ...styles.card,
                animationDelay: `${index * 60}ms, ${index * 60}ms`,
              }}
            >
              <h2 style={styles.cardTitle}>{topic.name}</h2>
              <p style={styles.cardMeta}>{topic.category}</p>
            </article>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    animation: 'surfaceFade 540ms ease-out forwards',
  },
  label: {
    fontWeight: 600,
    color: '#1f2937',
    fontSize: '0.95rem',
    letterSpacing: '0.02em',
  },
  input: {
    padding: '12px 16px',
    borderRadius: '12px',
    border: '1px solid #d1d5db',
    fontSize: '1rem',
    transition: 'box-shadow 0.2s ease, border 0.2s ease',
    outline: 'none',
    boxShadow: '0 1px 2px rgba(15, 23, 42, 0.06)',
  },
  cardsContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '20px',
  },
  card: {
    backgroundColor: '#f8fafc',
    borderRadius: '16px',
    padding: '20px',
    border: '1px solid #e2e8f0',
    boxShadow: '0 6px 20px rgba(15, 23, 42, 0.09)',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    opacity: 0,
    animation:
      'cardEnter 440ms cubic-bezier(0.22, 1, 0.36, 1) forwards, floatPulse 6.4s ease-in-out infinite',
  },
  cardTitle: {
    margin: 0,
    fontSize: '1.1rem',
    fontWeight: 600,
    color: '#0f172a',
  },
  cardMeta: {
    margin: 0,
    fontSize: '0.9rem',
    color: '#64748b',
  },
  emptyState: {
    gridColumn: '1 / -1',
    textAlign: 'center',
    padding: '40px',
    borderRadius: '16px',
    backgroundColor: '#f1f5f9',
    border: '1px dashed #cbd5f5',
    fontWeight: 500,
    color: '#475569',
    opacity: 0,
    animation: 'emptyStateReveal 320ms ease-out forwards',
  },
};

export default TopicSearch;
