import ClubPhoto from '../components/ClubPhoto';

export default function About() {
  return (
    <section id="about" className="section club-section">
      <div className="about-grid">
        <div>
          <h2 className="section-title">About the club</h2>
          <p>Founded in 2017, The Robotics Club is a student-led technical club in the Department of Electrical and Electronics Engineering at Amrita School of Engineering, Amritapuri.</p>
          <p>Members design, program and test robots together. Senior students and faculty mentor teams as they move from a first circuit to a working prototype, a research project or a national competition.</p>
        </div>
        <ClubPhoto file="interaction" caption="Club members demonstrating a robot to visitors" />
      </div>
    </section>
  );
}
