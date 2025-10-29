// tests/ActualizarPerfil/cp07-cambiar-contrasena-logout-login.spec.ts
import { test, expect } from "@playwright/test";

test.setTimeout(60000);

test("CP07 - Verificar que se puede cambiar la contraseña y luego iniciar sesión de nuevo con la nueva contraseña", async ({ page }) => {
  // Contraseña actual y nueva
  const passwordActual = "Fchack96.";
  const passwordNueva = "NuevaPass123.";
  const username = "FcHack1761611434524";

  // 1. Iniciar sesión con las credenciales actuales
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 1280, height: 800 });

  console.log("=== Paso 1: Iniciar sesión con contraseña actual ===");
  await page.fill('input[name="login"]', username);
  await page.fill('input[name="password"]', passwordActual);
  await page.click('button:has-text("Login")');

  // 2. Cambiar la contraseña
  await page.waitForSelector('a:has-text("Profile")', { timeout: 10000 });
  await page.click('a:has-text("Profile")');

  await page.waitForSelector('input[name="currentPassword"]', { timeout: 10000 });

  console.log("\n=== Paso 2: Cambiando contraseña ===");
  await page.fill('input[name="currentPassword"]', passwordActual);
  await page.fill('input[name="newPassword"]', passwordNueva);
  await page.fill('input[name="newPasswordConfirmation"]', passwordNueva);

  await page.click('button:has-text("Save")');

  // 3. Verificar mensaje de éxito aparece
  const mensaje = page.locator(".result");
  await expect(mensaje).toBeVisible({ timeout: 10000 });

  const textoMensaje = await mensaje.textContent();
  console.log("Mensaje mostrado:", textoMensaje?.trim());

  await expect(mensaje).toContainText("The profile has been saved successful");
  console.log("✓ Contraseña cambiada exitosamente");

  // 4. Hacer logout
  console.log("\n=== Paso 3: Hacer logout ===");
  const logoutBtn = page.locator('a:has-text("Logout")');
  await logoutBtn.click();

  await page.waitForSelector('input[name="login"]', { timeout: 10000 });
  console.log("✓ Logout exitoso");

  // 5. Iniciar sesión con la nueva contraseña
  console.log("\n=== Paso 4: Iniciar sesión con nueva contraseña ===");
  await page.fill('input[name="login"]', username);
  await page.fill('input[name="password"]', passwordNueva);
  await page.click('button:has-text("Login")');

  // 6. Verificar que el login fue exitoso
  await page.waitForSelector('a:has-text("Profile")', { timeout: 10000 });
  console.log("✓ Login exitoso con nueva contraseña");

  // 7. Restaurar contraseña original (cleanup)
  console.log("\n=== Paso 5: Restaurando contraseña original ===");
  await page.click('a:has-text("Profile")');
  await page.waitForSelector('input[name="currentPassword"]', { timeout: 10000 });

  await page.fill('input[name="currentPassword"]', passwordNueva);
  await page.fill('input[name="newPassword"]', passwordActual);
  await page.fill('input[name="newPasswordConfirmation"]', passwordActual);

  await page.click('button:has-text("Save")');

  const mensajeRestauracion = page.locator(".result");
  await expect(mensajeRestauracion).toBeVisible({ timeout: 10000 });

  console.log("✓ Contraseña restaurada a la original");
  
  console.log("\n=== PRUEBA COMPLETADA EXITOSAMENTE ===");
  console.log("1. El cambio de contraseña fue exitoso");
  console.log("2. El logout funcionó correctamente");
  console.log("3. Se pudo iniciar sesión con la nueva contraseña");
});