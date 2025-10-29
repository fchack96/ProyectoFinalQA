// tests/ActualizarPerfil/cp06-campos-first-last-name-vacios.spec.ts
import { test, expect } from "@playwright/test";

test.setTimeout(60000);

test("CP06 - Verificar que los campos First Name y Last Name sean requeridos y que el botón Save se desactive", async ({ page }) => {
  // 1. Iniciar sesión con las credenciales proporcionadas
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 1280, height: 800 });

  console.log("Iniciando sesión...");
  await page.fill('input[name="login"]', "FcHack1761611434524");
  await page.fill('input[name="password"]', "Fchack96.");
  await page.click('button:has-text("Login")');

  // 2. Acceder a la página de perfil
  await page.waitForSelector('a:has-text("Profile")', { timeout: 10000 });
  await page.click('a:has-text("Profile")');

  // 3. Borrar los valores de First Name y Last Name
  await page.waitForSelector('input[name="firstName"]', { timeout: 10000 });

  console.log("Borrando valores de First Name y Last Name...");
  await page.fill('input[name="firstName"]', "");
  await page.fill('input[name="lastName"]', "");

  // 4. Verificar que aparezcan los mensajes "First Name is required" y "Last Name is required"
  const firstNameError = page.locator('text=/First Name is required/i');
  const lastNameError = page.locator('text=/Last Name is required/i');

  await expect(firstNameError).toBeVisible({ timeout: 5000 });
  await expect(lastNameError).toBeVisible({ timeout: 5000 });

  console.log("✓ Mensajes de error mostrados correctamente:");
  console.log("  - First Name is required");
  console.log("  - Last Name is required");

  // 5. Verificar que el botón Save esté deshabilitado
  const saveBtn = page.locator('button:has-text("Save")');
  await expect(saveBtn).toBeDisabled();

  console.log("✓ El botón Save está deshabilitado cuando los campos están vacíos");

  // Verificar que al llenar los campos, el botón se habilita nuevamente
  console.log("\nLlenando campos para verificar que el botón se habilite...");
  await page.fill('input[name="firstName"]', "Carlos");
  await page.fill('input[name="lastName"]', "Contreras");

  await page.waitForTimeout(1000);

  // Los mensajes de error deben desaparecer
  await expect(firstNameError).not.toBeVisible();
  await expect(lastNameError).not.toBeVisible();

  // El botón Save debe estar habilitado
  await expect(saveBtn).toBeEnabled();

  console.log("✓ Los mensajes de error desaparecieron");
  console.log("✓ El botón Save se habilitó al llenar los campos");
});