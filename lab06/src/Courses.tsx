import { Link } from 'react-router-dom';
import { courses } from './data'; // импортируем данные курсов
import './App.css';

function Courses() {
  return (
    <ul>
      {courses.map((c) => (
        <li key={c.id}>
          <Link to={`/courses/${c.id}`}>{c.name}</Link> {/* добавляем ссылку на курс */}
        </li>
      ))}
    </ul>
  );
}

export default Courses;