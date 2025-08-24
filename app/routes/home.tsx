import type { Route } from './+types/home';
import { Welcome } from '../welcome/welcome';
import { Link } from 'react-router';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'New React Router App' },
    { name: 'description', content: 'Welcome to React Router!' },
  ];
}

export default function Home() {
  return (
    <div className="h-screen flex items-center justify-center flex-col">
      <h1 className="mb-3">Welcome! Go to your todos:</h1>
      <Link to="/todos" className="hover:underline cursor-pointer">
        View Todos
      </Link>
    </div>
  );
}
