// tests/RegistroUsuario/cp04-contrasenas-no-coinciden.spec.ts
import { test, expect } from "@playwright/test";

test("CP04 - Mensaje inmediato cuando las contraseñas no coinciden", async ({ page }) => {
  // 1. Abrir el sitio web
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 710, height: 735 });

  // 2. Hacer clic en "Register"
  await page.click('text=Register');
  await page.waitForSelector("#username", { timeout: 15000 });

  // 3. Llenar todos los campos, pero con contraseñas diferentes
  const timestamp = Date.now();
  
  console.log("Llenando formulario con contraseñas diferentes...");

  await page.fill("#username", `user${timestamp}`);
  await page.fill("#firstName", "Ana");
  await page.fill("#lastName", "Martínez");
  await page.fill("#password", "Password123.");
  await page.fill("#confirmPassword", "DifferentPass123.");

  // 4. Observar la respuesta sin enviar
  // El mensaje debe aparecer automáticamente sin hacer clic en Register
  console.log("Esperando mensaje de error automático...");

  const errorMsg = page.locator('text=Passwords do not match');
  await expect(errorMsg).toBeVisible({ timeout: 5000 });

  const mensajeError = await errorMsg.textContent();
  console.log("Mensaje de error mostrado:", mensajeError?.trim());
  
  // Validar que el mensaje es el esperado
  expect(mensajeError?.trim()).toContain("Passwords do not match");
});