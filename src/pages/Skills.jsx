import PageSection from '../components/PageSection'
import TileLogo from '../components/TileLogo'
import { skills, twoDigits } from '../data/site'
import Icon from '../components/Icons'

export default function Skills() {
  return (
    <PageSection id="skills" className="skills-section">
      <div className="capability-grid">
        {skills.map((group, index) => (
          <article
            className={`capability-card skill-card${group.wide ? ' is-wide' : ''}`}
            key={group.category}
          >
            <div className="capability-card-header">
              <span className="capability-number">{twoDigits(index + 1)}</span>
              <span className="capability-status">
                <span aria-hidden="true" />
                {`${group.skills.length} ${group.skills.length === 1 ? 'skill' : 'skills'}`}
              </span>
            </div>

            <div className="capability-content">
              <h2>{group.category}</h2>
              <p>{group.description}</p>
            </div>

            <ul className="skill-tiles">
              {group.skills.map((skill) => (
                <li key={skill.name} className="skill-tile">
                  <TileLogo
                    src={skill.image && `/assets/skills/${skill.image}`}
                    name={skill.name}
                    photo={skill.photo}
                    icon={skill.icon && <Icon name={skill.icon} />}
                  />
                  <span className="skill-tile-name">{skill.name}</span>
                  {skill.use && <span className="skill-tile-use">{skill.use}</span>}
                </li>
              ))}
            </ul>

            <div className="capability-decoration" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </article>
        ))}
      </div>
    </PageSection>
  )
}
