/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Library } from './pages/Library';
import { SpacedRepetition } from './pages/SpacedRepetition';
import { Game } from './pages/Game';
import { Statistics } from './pages/Statistics';
import { StudyMode } from './pages/StudyMode';
import { Favorites } from './pages/Favorites';
import { Notes } from './pages/Notes';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Library />} />
          <Route path="spaced-repetition" element={<SpacedRepetition />} />
          <Route path="study" element={<StudyMode />} />
          <Route path="game" element={<Game />} />
          <Route path="statistics" element={<Statistics />} />
          <Route path="favorites" element={<Favorites />} />
          <Route path="notes" element={<Notes />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
