import ClubPhoto from '../components/ClubPhoto';
import orientation from '../../source-material/club_Promotion/_TRC Orientation PPT main.pdf?url';
import activityReport from '../../source-material/club_Promotion/Robotics Club-Activity 2025.docx?url';

export default function Join() {
  return (
    <section id="join" className="section club-section">
      <h2 className="section-title">Connect with the club</h2>
      <div className="club-contact">
        <div>
          <p>Follow the Amritapuri team for workshop announcements and recruitment updates.</p>
          <div className="club-resources">
            <a href="https://www.linkedin.com/company/amritatrc/posts/?feedView=all">LinkedIn</a>
            <a href="https://www.instagram.com/the_robotics_club/">Instagram</a>
            <a href="https://forms.gle/eHNuCx4PsvgLEYVo6">2026 recruitment form</a>
          </div>
          <h3>Club documents</h3>
          <div className="club-resources">
            <a href={orientation} download>2026 orientation deck · PDF · 31.2 MB</a>
            <a href={activityReport} download>2025 activity report · DOCX · 2.5 MB</a>
          </div>
        </div>
        <ClubPhoto file="Social_Media_links" caption="Scan to follow The Robotics Club on LinkedIn or Instagram" />
      </div>
    </section>
  );
}
