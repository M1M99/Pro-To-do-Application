import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App Component (UI Testi)', () => {
  
  it('Düyməyə basanda modal açılmalıdır', () => {
    // 1. Render: App komponentini "virtual ekrana" basırıq
    render(<App />);

    // 2. Elementi tapmaq: Ekranda "Yeni Task" yazılan düyməni axtarırıq
    // 'regex' (/.../i) istifadə edirik ki, böyük-kiçik hərf fərqi olmasın
    const button = screen.getByText(/Yeni Task/i);

    // 3. Yoxlama 1: Düymə həqiqətən ekranda varmı?
    expect(button).toBeInTheDocument();

    // 4. Action: Robota deyirik ki, o düyməyə klikləsin
    fireEvent.click(button);

    // 5. Yoxlama 2: Kliklədikdən sonra Modal açıldımı?
    // Modalın içindəki "Nə etmək lazımdır?" yazısını axtarırıq
    const modalInput = screen.getByText(/Nə etmək lazımdır/i);
    
    expect(modalInput).toBeInTheDocument(); // Ekranda varsa, deməli modal açılıb!
  });

});