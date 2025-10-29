// tests/RegistroUsuario/cp03-boton-register-deshabilitado.spec.ts
import { test, expect } from "@playwright/test";

test("CP03 - Botón Register solo habilitado al completar todos los campos", async ({ page }) => {
  // 1. Abrir el sitio web
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 710, height: 735 });

  // 2. Hacer clic en "Register"
  await page.click('text=Register');
  await page.waitForSelector("#username", { timeout: 15000 });

  const registerBtn = page.locator('button:has-text("Register")');
  
  // 3. Llenar campos por campo
  console.log("Verificando estado del botón con formulario vacío...");
  
  // Verificar que el botón está deshabilitado inicialmente
  await expect(registerBtn).toBeDisabled();
  console.log("✓ Botón deshabilitado con campos vacíos");

  // 4. Observar el estado del botón Register tras cada cambio
  await page.fill("#username", "testuser");
  await expect(registerBtn).toBeDisabled();
  console.log("✓ Botón deshabilitado después de llenar username");

  await page.fill("#firstName", "Pedro");
  await expect(registerBtn).toBeDisabled();
  console.log("✓ Botón deshabilitado después de llenar firstName");

  await page.fill("#lastName", "López");
  await expect(registerBtn).toBeDisabled();
  console.log("✓ Botón deshabilitado después de llenar lastName");

  await page.fill("#password", "Test123.");
  await expect(registerBtn).toBeDisabled();
  console.log("✓ Botón deshabilitado después de llenar password");

  // Al llenar el último campo, el botón debe habilitarse
  await page.fill("#confirmPassword", "Test123.");
  await expect(registerBtn).toBeEnabled();
  console.log("✓ Botón habilitado al completar todos los campos");
});