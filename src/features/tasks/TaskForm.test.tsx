import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { Task } from '../../types/task';
import { TaskForm } from './TaskForm';

describe('TaskForm', () => {
  it('показывает ошибки валидации и не отправляет форму при пустых обязательных полях', async () => {
    const user = userEvent.setup();
    const handleSubmit = jest.fn();
    const handleCancel = jest.fn();

    render(<TaskForm onSubmit={handleSubmit} onCancel={handleCancel} />);

    const submitButton = screen.getByRole('button', {
      name: /создать задачу/i,
    });
    await user.click(submitButton);

    expect(screen.getByText('Введите название задачи')).toBeInTheDocument();
    expect(screen.getByText('Укажите исполнителя')).toBeInTheDocument();
    expect(handleSubmit).not.toHaveBeenCalled();
  });

  it('отправляет очищенные данные при корректном заполнении формы', async () => {
    const user = userEvent.setup();
    const handleSubmit = jest.fn();
    const handleCancel = jest.fn();

    render(<TaskForm onSubmit={handleSubmit} onCancel={handleCancel} />);

    await user.type(
      screen.getByLabelText(/название задачи/i),
      '  Написать компонентные тесты  '
    );
    await user.type(
      screen.getByLabelText(/описание/i),
      'Проверить валидацию и отправку'
    );
    await user.selectOptions(screen.getByLabelText(/приоритет/i), 'high');
    await user.type(screen.getByLabelText(/исполнитель/i), '  Полина  ');

    await user.click(screen.getByRole('button', { name: /создать задачу/i }));

    expect(handleSubmit).toHaveBeenCalledTimes(1);
    expect(handleSubmit).toHaveBeenCalledWith({
      title: 'Написать компонентные тесты',
      description: 'Проверить валидацию и отправку',
      status: 'todo',
      priority: 'high',
      assignee: 'Полина',
      dueDate: '',
    });
  });

  it('предзаполняет поля в режиме редактирования задачи', () => {
    const existingTask: Task = {
      id: '10',
      title: 'Существующая задача',
      description: 'Текст описания',
      status: 'in-progress',
      priority: 'low',
      assignee: 'Алексей',
      createdAt: '2026-12-10T10:00:00.000Z',
      dueDate: '2026-12-20',
    };

    render(
      <TaskForm
        initialTask={existingTask}
        onSubmit={jest.fn()}
        onCancel={jest.fn()}
      />
    );

    expect(screen.getByLabelText(/название задачи/i)).toHaveValue(
      'Существующая задача'
    );
    expect(screen.getByLabelText(/исполнитель/i)).toHaveValue('Алексей');
    expect(
      screen.getByRole('button', { name: /сохранить/i })
    ).toBeInTheDocument();
  });
});
