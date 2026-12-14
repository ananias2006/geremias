import test from 'node:test';
import assert from 'node:assert/strict';
import { HERO_SLIDES, SERVICES } from '../data/f1Content';
import {
  buildWhatsAppUrl,
  evaluateSwipeGesture,
  filterServicesByCategory,
  resolveSlideIndex,
  WHATSAPP_NUMBER,
} from './f1Logic';

test('buildWhatsAppUrl targets F1 AUTO CENTER number with default and service-specific copy', () => {
  const generic = buildWhatsAppUrl();
  assert.ok(generic.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`));
  assert.ok(decodeURIComponent(generic).includes('F1 AUTO CENTER'));

  const brakes = buildWhatsAppUrl('FREIOS');
  assert.ok(decodeURIComponent(brakes).includes('FREIOS'));
});

test('resolveSlideIndex wraps cleanly forward and backward across hero slides', () => {
  assert.equal(resolveSlideIndex(0, 1, 3), 1);
  assert.equal(resolveSlideIndex(2, 1, 3), 0);
  assert.equal(resolveSlideIndex(0, -1, 3), 2);
  assert.equal(resolveSlideIndex(1, -1, 3), 0);
  assert.equal(resolveSlideIndex(0, 1, 0), 0);
});

test('evaluateSwipeGesture detects left/right swipes and ignores small jitter', () => {
  assert.equal(evaluateSwipeGesture(-80, 0, 48), 1);
  assert.equal(evaluateSwipeGesture(80, 0, 48), -1);
  assert.equal(evaluateSwipeGesture(-12, 0, 48), 0);
  assert.equal(evaluateSwipeGesture(15, 0, 48), 0);
  // Fast flick swipe with short distance
  assert.equal(evaluateSwipeGesture(-20, -0.5, 48), 1);
});

test('filterServicesByCategory returns all 7 services and filters cleanly by category', () => {
  assert.equal(SERVICES.length, 7);
  assert.equal(HERO_SLIDES.length, 1);
  assert.equal(HERO_SLIDES[0].mediaType, 'video');

  const all = filterServicesByCategory(SERVICES, 'all');
  assert.equal(all.length, 7);

  const rodagem = filterServicesByCategory(SERVICES, 'rodagem');
  assert.equal(rodagem.length, 3);
  assert.deepEqual(
    rodagem.map((s) => s.id),
    ['freios', 'pneus', 'alinhamento-balanceamento']
  );

  const mecanica = filterServicesByCategory(SERVICES, 'mecanica');
  assert.equal(mecanica.length, 2);

  const climatizacao = filterServicesByCategory(SERVICES, 'climatizacao');
  assert.equal(climatizacao.length, 2);
});
