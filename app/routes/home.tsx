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
    <div className="min-h-screen max-w-full p-10 flex items-center justify-center  flex-col">
      <h1 className="mb-3 text-gray-900 text-center">
        Welcome to your Todo List App! 🚀 Stay organized and conquer your tasks
        with ease. Let's get started by adding your first todo! Create tasks,
        set priorities, and track your progress effortlessly. Ready to get
        organized? Click add todo button to jump to your todo list and start
        adding tasks to crush! ✍️
      </h1>

      <Link
        to="/todos"
        className="font-medium text-white mt-3 px-8 py-2 bg-green-700 hover:bg-green-600 rounded-md cursor-pointer"
      >
        Add Todo
      </Link>
    </div>
  );
}
