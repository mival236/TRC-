import ClubPhoto from '../components/ClubPhoto';

const events = [
  {
    title: 'RoboFest Gujarat 5.0',
    summary: 'At IIT Gandhinagar, teams demonstrated a maze solver and an underwater vehicle. Two intelligent ground vehicle teams qualified for Level III.',
    photos: [
      ['AMS_GUJCOST', 'Maze solver team at RoboFest'],
      ['AUV_GUJCOST', 'Underwater vehicle team with their prototype'],
      ['IGV_1_GUJCOST', 'Intelligent ground vehicle team at RoboFest'],
      ['IGV_2_GUJCOST', 'Second intelligent ground vehicle team'],
    ],
    posters: [
      ['1771573058978', 'Level III qualification announcement for both IGV teams'],
      ['1771573219582', 'RoboFest finalist poster featuring the six-wheel rover'],
      ['1771577297052', 'RoboFest finalist poster featuring the enclosed rover'],
    ],
  },
  {
    title: 'e-Yantra · IIT Bombay',
    summary: 'The CropDrop Bot team earned Level II certification in the 2025–26 agricultural logistics challenge.',
    photos: [['E-yantra', 'CropDrop Bot team with their certificate']],
    posters: [['1776779454065', 'e-Yantra 2025–26 Level II certificate announcement']],
  },
  {
    title: 'Exhibitions and awards',
    summary: 'The club earned first prize at ICRM 2025, Best Robotics Project at SRISHTI 2026, and Best Hardware Project at the STARLET 5.0 Hackathon.',
    photos: [['ICRM', 'ICRM award presentation'], ['Shristi', 'SRISHTI robotics project award presentation']],
    posters: [['1785413014092', 'STARLET 5.0 Best Hardware Project award, July 2026']],
  },
  {
    title: 'Mathematics and MATLAB for Robotics',
    summary: 'In collaboration with Amrita iGEM, the club offered online training in mathematical foundations and MATLAB applications for robotics.',
    posters: [['Matlab_workshop', 'Mathematics and MATLAB for Robotics workshop announcement'], ['Matlab_workshop_summary', 'Workshop programme and session details']],
  },
];

export default function Activities() {
  return (
    <section id="activities" className="section club-section">
      <h2 className="section-title">Competitions and workshops</h2>
      {events.map(({ title, summary, photos, posters }) => (
        <article className="club-event" key={title}>
          <h3>{title}</h3>
          <p>{summary}</p>
          {photos && <div className="club-gallery">{photos.map(([file, caption]) =>
            <ClubPhoto key={file} file={file} caption={caption} />)}</div>}
          <details open={!photos}>
            <summary>{photos ? 'View award posters' : 'Workshop materials'} ({posters.length})</summary>
            <div className="club-gallery">{posters.map(([file, caption]) =>
              <ClubPhoto key={file} file={file} caption={caption} poster />)}</div>
          </details>
        </article>
      ))}
    </section>
  );
}
