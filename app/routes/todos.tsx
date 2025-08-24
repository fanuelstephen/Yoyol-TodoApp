import React, { useEffect, useRef, useState } from 'react';
import {
  Form,
  Link,
  useActionData,
  useLoaderData,
  useNavigation,
  type ActionFunctionArgs,
} from 'react-router';

export async function loader({ request }: ActionFunctionArgs) {
  const apiURL = await fetch(
    'https://jsonplaceholder.typicode.com/todos?_limit=10'
  );
  const todos = await apiURL.json();
  return todos.map((t: any) => ({
    id: t.id,
    todo: t.title,
    completed: t.completed,
  }));
}

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const buttonAction = formData.get('_action');

  if (buttonAction === 'add') {
    return {
      type: 'add',
      todo: formData.get('todo'),
      id: Date.now(),
      completed: false,
    };
  }

  if (buttonAction === 'delete') {
    const id = Number(formData.get('id'));
    return { type: 'delete', id };
  }

  if (buttonAction === 'toggle') {
    const id = Number(formData.get('id'));
    return { type: 'toggle', id };
  }

  return { error: 'Unknown action' };
}

export default function TodosPage() {
  const loaderTodos = useLoaderData<any[]>();
  const actionData = useActionData<any>();
  const navigation = useNavigation();
  const inputRef = useRef<HTMLInputElement>(null);

  const [todos, setTodos] = useState<any[]>(loaderTodos);

  // ✅ On mount: initialize from localStorage or fall back to loaderTodos
  useEffect(() => {
    const saved = localStorage.getItem('todos');
    if (saved) {
      setTodos(JSON.parse(saved));
    } else {
      setTodos(loaderTodos);
      localStorage.setItem('todos', JSON.stringify(loaderTodos));
    }
  }, [loaderTodos]);

  // ✅ Handle add, delete, toggle
  useEffect(() => {
    if (!actionData) return;

    setTodos((prev) => {
      let updated = [...prev];

      if (actionData.type === 'add') {
        updated = [
          ...prev,
          { id: actionData.id, todo: actionData.todo, completed: false },
        ];
        if (inputRef.current) inputRef.current.value = '';
      }

      if (actionData.type === 'delete') {
        updated = prev.filter((t) => t.id !== actionData.id);
      }

      if (actionData.type === 'toggle') {
        updated = prev.map((t) =>
          t.id === actionData.id ? { ...t, completed: !t.completed } : t
        );
      }

      localStorage.setItem('todos', JSON.stringify(updated));
      return updated;
    });
  }, [actionData]);

  return (
    <div className="min-h-screen flex items-center justify-center ">
      <div className="bg-gray-50 p-8 rounded-2xl shadow-lg w-full max-w-lg">
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-700">
          My Todos
        </h1>

        {/* Add Todo */}
        <Form method="post" className="flex items-center gap-2 mb-6">
          <input type="hidden" name="_action" value="add" />
          <input
            ref={inputRef}
            type="text"
            name="todo"
            placeholder="What needs to be done?"
            className=" bg-transparent flex-1 border-b  px-4 py-2 focus:outline-none text-gray-700 outline-none"
          />
          <button
            type="submit"
            className="bg-gray-800 text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-gray-900 transition cursor-pointer duration-300"
          >
            +
          </button>
        </Form>

        {/* Todo List */}
        <ul className="space-y-3">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between border border-gray-400 shadow rounded-xl px-4 py-3 text-gray-700"
            >
              <Form method="post" className="flex items-center gap-3 flex-1">
                <input type="hidden" name="_action" value="toggle" />
                <input type="hidden" name="id" value={todo.id} />
                <input
                  type="hidden"
                  name="completed"
                  value={String(todo.completed)}
                />
                <button
                  type="submit"
                  className="px-3 py-1 text-sm border rounded-lg"
                >
                  <span className="text-gray-700 cursor-pointer">
                    {todo.completed ? 'Undo' : 'Done'}
                  </span>
                </button>
                <span
                  className={`${
                    todo.completed ? 'line-through text-gray-500' : ''
                  }`}
                >
                  {todo.todo}
                </span>
              </Form>

              <Form method="post">
                <input type="hidden" name="_action" value="delete" />
                <input type="hidden" name="id" value={todo.id} />
                <button
                  type="submit"
                  className="text-gray-800 hover:text-gray-900 text-sm font-medium cursor-pointer"
                >
                  X
                </button>
              </Form>
            </li>
          ))}
        </ul>

        {/* Footer Info */}
        <div className="mt-6 text-center text-sm text-gray-500">
          {todos.filter((t) => !t.completed).length} items left · Keep going 🚀
          <blockquote className="mt-3 italic">
            "Doing what you love is the cornerstone of having abundance in your
            life". --Wayne Dyer
          </blockquote>
        </div>
      </div>
    </div>
  );
}
