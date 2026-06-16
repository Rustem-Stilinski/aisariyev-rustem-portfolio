import { interests } from '../data/content';

export default function Interests() {
  return (
    <section className="page container rise">
      <h1 className="page-title">My hobbies</h1>

      <div className="gallery">
        {interests.map((item) => (
          <article key={item.id} className="card gallery__item">
            <img
              className="art"
              src={`${import.meta.env.BASE_URL}images/${item.id}.jpeg`}
              alt={item.title}
              loading="lazy"
            />
            <div className="gallery__body">
              <h3 className="gallery__title">{item.title}</h3>
              <p className="gallery__desc">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
