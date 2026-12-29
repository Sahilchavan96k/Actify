import Icon from '../components/Icon.jsx';
import PageHeading from '../components/PageHeading.jsx';
import StatusBadge from '../components/StatusBadge.jsx';

function TestResults({ results }) {
  const average = Math.round(results.reduce((sum, item) => sum + item.score, 0) / (results.length || 1));
  return <>
    <PageHeading eyebrow="ASSESSMENT CENTER" title="Test results" description="Review your completed assessments and scores." action={<span className="average-score"><Icon name="award" size={16}/> Average score <strong>{average}%</strong></span>} />
    <section className="result-overview"><div className="result-overview-card"><span className="result-icon violet"><Icon name="file" size={19}/></span><div><small>Assessments completed</small><strong>{results.length}</strong></div></div><div className="result-overview-card"><span className="result-icon green"><Icon name="check" size={19}/></span><div><small>Passed assessments</small><strong>{results.filter((item) => item.result === 'Passed').length}</strong></div></div><div className="result-overview-card"><span className="result-icon blue"><Icon name="chart" size={19}/></span><div><small>Average score</small><strong>{average}%</strong></div></div></section>
    <section className="content-card results-card"><div className="card-heading"><div><h2>Assessment history</h2><p>Your completed tests and scores.</p></div><span className="pill-label"><i/> Completed</span></div><div className="result-list">{results.map((result) => <article className="result-row" key={result.id}><div className="result-subject-icon"><Icon name="file" size={19}/></div><div className="result-subject"><strong>{result.title}</strong><span>{result.category} · {result.date}</span></div><div className="score-block"><div className="score-track"><span style={{ width: `${result.score}%` }}/></div><strong>{result.score}<small>/{result.total}</small></strong></div><StatusBadge value={result.result}/><button className="icon-button" onClick={() => window.alert(`${result.title}\nScore: ${result.score}/${result.total}\nResult: ${result.result}`)} title="View result"><Icon name="arrowUpRight"/></button></article>)}</div></section>
    <p className="demo-note">Scores are sample values. No external assessment platform is connected.</p>
  </>;
}

export default TestResults;
