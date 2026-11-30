import path from 'node:path';
import { expect, test, Page, Locator } from '@playwright/test';

// URL mặc định của ứng dụng khi không cấu hình biến môi trường.
const BASE_URL = process.env.PLAYWRIGHT_BASE_URL ?? 'http://127.0.0.1:3000';

// Trạng thái đăng nhập được lưu để sử dụng trong các test cần xác thực.
const STORAGE_STATE = process.env.PLAYWRIGHT_STORAGE_STATE;

// Tiêu đề tài liệu và bộ sưu tập dùng trong môi trường kiểm thử.
const DOC_TITLE = process.env.VRT_DOC_TITLE ?? 'VRT Document';
const COLLECTION_TITLE = process.env.VRT_COLLECTION_TITLE ?? 'VRT Collection';

// File CSS hỗ trợ ổn định giao diện khi chụp screenshot.
const stylePath = path.join(__dirname, 'screenshot.css');

// Chạy test tuần tự để hạn chế ảnh hưởng giữa các test.
test.describe.configure({ mode: 'serial' });

// Chuyển đường dẫn tương đối thành URL đầy đủ.
function absUrl(route: string) {
  return new URL(route, BASE_URL).toString();
}

// Mở trang và chờ tải ổn định trước khi kiểm thử.
async function gotoStable(page: Page, route: string) {
  await page.goto(absUrl(route), { waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('networkidle');
  await page.mouse.move(0, 0);
}

// Loại bỏ hiệu ứng hover và chờ mạng ổn định trước khi chụp ảnh.
async function hideHoverAndWait(page: Page) {
  await page.mouse.move(-1, -1);
  await page.waitForLoadState('networkidle');
}

// Chụp screenshot toàn trang và so sánh với ảnh chuẩn.
async function snapshot(page: Page, name: string) {
  await hideHoverAndWait(page);
  await expect(page).toHaveScreenshot(`${name}.png`, {
    fullPage: true,          // Chụp toàn bộ trang.
    animations: 'disabled',  // Tắt animation để ảnh ổn định.
    caret: 'hide',           // Ẩn con trỏ nhập liệu.
    stylePath,               // Áp dụng CSS hỗ trợ chụp ảnh.
    maxDiffPixels: 80,        // Cho phép tối đa 80 pixel khác biệt.
    threshold: 0.1,           // Ngưỡng sai khác màu sắc của pixel.
  });
}

// Tìm và click phần tử đầu tiên có thể sử dụng.
// Trả về true nếu tìm thấy và thực hiện click.
async function clickFirstVisible(page: Page, candidates: Array<{ role: 'button' | 'link' | 'menuitem'; name: RegExp }>): Promise<boolean> {
  for (const candidate of candidates) {
    const loc = page.getByRole(candidate.role, { name: candidate.name }).first();
    if (await loc.count()) {
      await loc.click();
      return true;
    }
  }
  return false;
}

// Tìm ô nhập liệu theo tên hoặc placeholder rồi điền dữ liệu.
async function fillFirstVisible(page: Page, candidates: Array<{ role: 'textbox' | 'searchbox'; name?: RegExp; placeholder?: RegExp }>, value: string): Promise<boolean> {
  for (const candidate of candidates) {
    let loc: Locator | null = null;

    // Ưu tiên tìm theo tên truy cập (accessible name).
    if (candidate.name) {
      loc = page.getByRole(candidate.role, { name: candidate.name }).first();
    } else if (candidate.placeholder) {
      loc = page.getByPlaceholder(candidate.placeholder).first();
    }

    if (loc && (await loc.count())) {
      await loc.fill(value);
      return true;
    }
  }
  return false;
}

// Tìm nút điều khiển sidebar dựa trên các tên có thể xuất hiện.
async function getSidebarToggle(page: Page) {
  const candidates = [
    page.getByRole('button', { name: /Expand sidebar/i }),
    page.getByRole('button', { name: /Close pane/i }),
    page.getByRole('button', { name: /Expand/i }),
    page.getByRole('button', { name: /Collapse/i }),
  ];

  for (const loc of candidates) {
    if (await loc.count()) return loc.first();
  }

  throw new Error('Không tìm thấy nút sidebar.');
}

// 01: Kiểm tra giao diện đăng nhập.
test('01-login-screen', async ({ page }) => {
  await gotoStable(page, '/login');
  await snapshot(page, '01-login-screen');
});

// Các test bên dưới sử dụng trạng thái đăng nhập đã lưu.
test.describe('authenticated visual regression', () => {
  test.use({ storageState: STORAGE_STATE });

  // 02: Kiểm tra giao diện trang chủ.
  test('02-dashboard-home', async ({ page }) => {
    await gotoStable(page, '/home');
    await snapshot(page, '02-dashboard-home');
  });

  // 03: Mở rộng sidebar và kiểm tra giao diện.
  test('03-sidebar-expanded', async ({ page }) => {
    await gotoStable(page, '/home');

    const sidebarToggle = page.getByRole('button', {
      name: /Expand sidebar|Close pane|Expand|Collapse/i,
    }).first();

    if (await sidebarToggle.count()) {
      await sidebarToggle.click();
      await page.waitForLoadState('networkidle');
    }

    await snapshot(page, '03-sidebar-expanded');
  });

  // 04: Kiểm tra khu vực sidebar chứa danh sách tài liệu.
  test('04-documents-sidebar', async ({ page }) => {
    await gotoStable(page, '/home');

    const sidebarToggle = page.getByRole('button', {
      name: /Expand sidebar|Close pane|Expand|Collapse/i,
    }).first();

    if (await sidebarToggle.count()) {
      await sidebarToggle.click();
      await page.waitForLoadState('networkidle');
    }

    await snapshot(page, '04-documents-sidebar');
  });

  // 05: Mở tài liệu và chụp giao diện trình soạn thảo.
  test('05-document-editor-view', async ({ page }) => {
    await gotoStable(page, '/home');

    const candidates = [
      page.getByRole('link', { name: /VRT Document/i }),
      page.getByRole('link', { name: /Untitled/i }),
      page.getByRole('link', { name: /Document/i }),
      page.getByRole('link', { name: /Documents/i }),
    ];

    for (const candidate of candidates) {
      if (await candidate.count()) {
        await candidate.first().click();
        await page.waitForLoadState('networkidle').catch(() => {});
        break;
      }
    }

    await snapshot(page, '05-document-editor-view');
  });

  // 06: Kiểm tra khu vực nội dung của trình soạn thảo.
  test('06-editor-content', async ({ page }) => {
    await gotoStable(page, '/home');

    const opened = await clickFirstVisible(page, [
      { role: 'link', name: /VRT Document/i },
      { role: 'link', name: /Untitled/i },
      { role: 'link', name: /Document/i },
      { role: 'link', name: /Documents/i },
    ]);

    if (opened) {
      await page.waitForLoadState('networkidle').catch(() => {});
    }

    const editor = page.locator('[aria-label="Editor content"]');
    if (await editor.count()) {
      await editor.click().catch(() => {});
    }

    await snapshot(page, '06-editor-content');
  });

  // 07: Mở hộp thoại chia sẻ tài liệu.
  test('07-share-dialog', async ({ page }) => {
    await gotoStable(page, '/home');

    const opened = await clickFirstVisible(page, [
      { role: 'link', name: /VRT Document/i },
      { role: 'link', name: /Untitled/i },
      { role: 'link', name: /Document/i },
      { role: 'link', name: /Documents/i },
    ]);

    if (opened) {
      await page.waitForLoadState('networkidle').catch(() => {});
    }

    const shareButton = page.getByRole('button', { name: /^Share$/i }).first();
    if (await shareButton.count()) {
      await shareButton.click().catch(() => {});
    }

    await snapshot(page, '07-share-dialog');
  });

  // 08: Kiểm tra giao diện trang tìm kiếm.
  test('08-search-results', async ({ page }) => {
    await gotoStable(page, '/search');
    await snapshot(page, '08-search-results');
  });

  // 09: Mở luồng bình luận của tài liệu.
  test('09-comment-thread', async ({ page }) => {
    await gotoStable(page, '/home');

    const opened = await clickFirstVisible(page, [
      { role: 'link', name: /VRT Document/i },
      { role: 'link', name: /Untitled/i },
      { role: 'link', name: /Document/i },
      { role: 'link', name: /Documents/i },
    ]);

    if (opened) {
      await page.waitForLoadState('networkidle').catch(() => {});
    }

    const commentThreadButton = page.getByRole('button', {
      name: /View comment thread/i,
    }).first();

    if (await commentThreadButton.count()) {
      await commentThreadButton.click().catch(() => {});
    }

    await snapshot(page, '09-comment-thread');
  });

  // 10: Mở popover thông báo và kiểm tra giao diện.
  test('10-notifications-popover', async ({ page }) => {
    await gotoStable(page, '/home');

    const notificationsButton = page.getByRole('button', {
      name: /Notifications/i,
    }).first();

    if (await notificationsButton.count()) {
      await notificationsButton.click().catch(() => {});
    }

    await snapshot(page, '10-notifications-popover');
  });
});