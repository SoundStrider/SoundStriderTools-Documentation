import Heading from '@theme/Heading';
import styles from './styles.module.css';
import Link from '@docusaurus/Link'

const sections = [
  {
    title: 'Development Tools',
    description: 'Tools for Unreal Engine 5.5+ to aid with development.',
    to: '/dev/intro',
  }

  /*
  {
    title: 'Powered by React',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        Extend or customize your website layout by reusing React. Docusaurus can
        be extended while reusing the same header and footer.
      </>
    ),
  },
   */
];

function SectionCard({title, description, to}) {
    return (
        <Link className="card padding--lg" to={to}>
            <Heading as="h2">{title}</Heading>
            <p>{description}</p>
        </Link>
    );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {sections.map((props, idx) => (
            <SectionCard key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
