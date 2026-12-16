import { technologyIcons } from '../content/technology-icons';

export function TechTags({items}: {items: string[]}) {
  return <ul className="tags">{items.map(item => <li key={item}>
    {technologyIcons[item] && <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="currentColor"><path d={technologyIcons[item]}/></svg>}
    {item}
  </li>)}</ul>;
}