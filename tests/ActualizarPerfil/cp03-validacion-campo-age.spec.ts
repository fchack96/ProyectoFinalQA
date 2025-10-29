// tests/ActualizarPerfil/cp03-validacion-campo-age.spec.ts
import { test, expect } from "@playwright/test";

test.setTimeout(60000);

test("CP03 - Verificar validación del campo Age (solo números permitidos)", async ({ page }) => {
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

  // 3. Intentar actualizar el campo Age
  await page.waitForSelector('input[name="age"]', { timeout: 10000 });

  console.log("\n=== Prueba 1: Edad con letras (abcd) ===");
  await page.fill('input[name="age"]', "abcd");
  await page.click('button:has-text("Save")');

  // Verificar mensaje de error "Unknown error"
  let errorMsg = page.locator('text=/Unknown error/i');
  await expect(errorMsg).toBeVisible({ timeout: 5000 });
  console.log("✓ Se mostró 'Unknown error' al intentar guardar letras");

  // 4. Limpiar el campo Age e ingresar un valor numérico
  console.log("\n=== Prueba 2: Edad con números (25) ===");
  await page.fill('input[name="age"]', "");
  await page.fill('input[name="age"]', "25");

  // 5. Verificar que el valor numérico se guarde correctamente
  const valorAge = await page.inputValue('input[name="age"]');
  console.log("Valor en campo Age:", valorAge);
  expect(valorAge).toBe("25");

  // 6. Verificar que el valor numérico (25) se guardó correctamente
  await page.click('button:has-text("Save")');

  const mensaje = page.locator(".result");
  await expect(mensaje).toBeVisible({ timeout: 10000 });

  const textoMensaje = await mensaje.textContent();
  console.log("Mensaje mostrado:", textoMensaje?.trim());

  // 1. El sistema mostró correctamente el mensaje de error al intentar guardar letras
  // 2. El valor numérico (25) se guardó correctamente
  await expect(mensaje).toContainText("The profile has been saved successful");
  console.log("✓ El sistema guardó correctamente el valor numérico");
});