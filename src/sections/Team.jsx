import ClubPhoto from '../components/ClubPhoto';

const photos = [
  ['Club_members', 'Club members with their robots at the display table'],
  ['members', 'Student team presenting its builds'],
  ['bot_', 'A hands-on robot demonstration'],
  ['robot', 'Humanoid robot from the club collection'],
];

export default function Team() {
  return (
    <section id="team" className="section club-section">
      <h2 className="section-title">Club life</h2>
      <p>Senior and junior members meet to review prototypes, share hardware and demonstrate their work. Faculty coordinators Dr. Jayasree P.R. and Ms. Jayasree K.R. support the club in the Department of Electrical and Electronics Engineering.</p>
      <div className="club-gallery">{photos.map(([file, caption]) =>
        <ClubPhoto key={file} file={file} caption={caption} />)}</div>
    </section>
  );
}
