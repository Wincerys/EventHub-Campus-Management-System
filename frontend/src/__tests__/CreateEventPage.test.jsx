import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import CreateEventPage from '../pages/CreateEventPage';
import * as api from '../services/api';

vi.mock('../services/api', () => ({
  createEvent: vi.fn(),
  listCategories: vi.fn(),
  uploadPhotos: vi.fn(),
  getMyProfile: vi.fn(),
  isAuthed: vi.fn(),
}));

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async (importOriginal) => ({
  ...(await importOriginal()),
  useNavigate: () => mockNavigate,
}));

// A datetime-local value one week from now (the page rejects past dates)
const inAWeek = (() => {
  const d = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
})();

function renderPage() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <CreateEventPage />
      </MemoryRouter>
    </QueryClientProvider>
  );
}

// Renders the form as a signed-in organiser and waits for the categories to load
async function renderForm() {
  const view = renderPage();
  await screen.findByRole('heading', { name: 'Create Event' });
  await waitFor(() => expect(screen.getByRole('combobox')).toHaveValue('Technology'));
  return view;
}

function fillRequiredFields({ date = inAWeek } = {}) {
  fireEvent.change(screen.getByLabelText(/title/i), { target: { value: 'Test Event' } });
  fireEvent.change(screen.getByLabelText(/date & time/i), { target: { value: date } });
  fireEvent.change(screen.getByLabelText(/location/i), { target: { value: 'Test Location' } });
}

const fileInput = (container) => container.querySelector('input[type="file"]');
const submit = () => fireEvent.submit(screen.getByRole('button', { name: 'Create Event' }).closest('form'));

describe('CreateEventPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    api.isAuthed.mockReturnValue(true);
    api.getMyProfile.mockResolvedValue({ name: 'Olivia', role: 'ORGANIZER' });
    api.listCategories.mockResolvedValue(['Technology', 'Sports', 'Social']);
  });

  it('asks signed-out users to log in', () => {
    api.isAuthed.mockReturnValue(false);
    renderPage();

    expect(screen.getByRole('link', { name: 'login' })).toHaveAttribute('href', '/login');
    expect(screen.getByText(/to create events\./)).toBeInTheDocument();
    expect(api.getMyProfile).not.toHaveBeenCalled();
  });

  it('tells students that only organisers can create events', async () => {
    api.getMyProfile.mockResolvedValue({ name: 'Sam', role: 'STUDENT' });
    renderPage();

    expect(await screen.findByText(/only event organizers can create events/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Create Event' })).not.toBeInTheDocument();
  });

  it('shows the form to organisers, with the first category selected', async () => {
    await renderForm();

    for (const label of [/title/i, /description/i, /date & time/i, /location/i]) {
      expect(screen.getByLabelText(label)).toBeInTheDocument();
    }
    expect(screen.getByRole('option', { name: 'Sports' })).toBeInTheDocument();
  });

  it('shows a validation error when required fields are missing', async () => {
    await renderForm();
    submit();

    expect(await screen.findByText(/please fill title, date & time, location, and category/i)).toBeInTheDocument();
    expect(api.createEvent).not.toHaveBeenCalled();
  });

  it('rejects a date in the past', async () => {
    await renderForm();
    fillRequiredFields({ date: '2020-01-01T10:00' });
    submit();

    expect(await screen.findByText('Please choose a future date & time.')).toBeInTheDocument();
    expect(api.createEvent).not.toHaveBeenCalled();
  });

  it('creates the event and opens it', async () => {
    api.createEvent.mockResolvedValue({ id: 'test-id' });
    await renderForm();
    fillRequiredFields();
    fireEvent.change(screen.getByLabelText(/description/i), { target: { value: 'Test Description' } });
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'Sports' } });
    submit();

    await waitFor(() => expect(mockNavigate).toHaveBeenCalledWith('/events/test-id'));
    expect(api.createEvent).toHaveBeenCalledWith({
      title: 'Test Event',
      description: 'Test Description',
      dateTimeISO: inAWeek,
      location: 'Test Location',
      category: 'Sports',
    });
    expect(api.uploadPhotos).not.toHaveBeenCalled();
  });

  it('counts the selected photos', async () => {
    const { container } = await renderForm();
    const file = new File(['png'], 'photo.png', { type: 'image/png' });
    fireEvent.change(fileInput(container), { target: { files: [file] } });

    expect(screen.getByText('1 file(s) selected')).toBeInTheDocument();
  });

  it('rejects files that are not JPEG or PNG', async () => {
    const { container } = await renderForm();
    fillRequiredFields();
    const file = new File(['text'], 'notes.txt', { type: 'text/plain' });
    fireEvent.change(fileInput(container), { target: { files: [file] } });
    submit();

    expect(await screen.findByText('Only JPEG/PNG allowed.')).toBeInTheDocument();
    expect(api.createEvent).not.toHaveBeenCalled();
  });

  it('switches between an existing and a new category', async () => {
    api.createEvent.mockResolvedValue({ id: 'test-id' });
    await renderForm();

    fireEvent.click(screen.getByRole('button', { name: 'Create new' }));
    const newCategory = screen.getByPlaceholderText(/e\.g\., Campus, Tech, Social/i);
    fireEvent.change(newCategory, { target: { value: 'Music' } });
    fillRequiredFields();
    submit();
    await waitFor(() => expect(api.createEvent).toHaveBeenCalledWith(expect.objectContaining({ category: 'Music' })));

    fireEvent.click(screen.getByRole('button', { name: 'Choose existing' }));
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('shows the error message when the API call fails', async () => {
    api.createEvent.mockRejectedValue(new Error('Server error'));
    await renderForm();
    fillRequiredFields();
    submit();

    expect(await screen.findByText('Server error')).toBeInTheDocument();
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('uploads the photos after creating the event', async () => {
    api.createEvent.mockResolvedValue({ id: 'test-id' });
    api.uploadPhotos.mockResolvedValue({});
    const { container } = await renderForm();
    fillRequiredFields();
    const file = new File(['png'], 'photo.png', { type: 'image/png' });
    fireEvent.change(fileInput(container), { target: { files: [file] } });
    submit();

    await waitFor(() => expect(mockNavigate).toHaveBeenCalledWith('/events/test-id'));
    expect(api.uploadPhotos).toHaveBeenCalledWith('test-id', [file]);
  });
});
