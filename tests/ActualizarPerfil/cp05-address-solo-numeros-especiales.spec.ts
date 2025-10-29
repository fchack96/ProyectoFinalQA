// tests/ActualizarPerfil/cp05-address-solo-numeros-especiales.spec.ts
import { test, expect } from "@playwright/test";

test.setTimeout(60000);

test("CP05 - Verificar que el campo Address no acepta solo números ni solo caracteres especiales", async ({ page }) => {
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

  // 3. Intentar actualizar el campo Address con solo números
  await page.waitForSelector('input[name="address"]', { timeout: 10000 });

  console.log("\n=== Prueba 1: Solo números (1234567890) ===");
  await page.fill('input[name="address"]', "1234567890");
  await page.click('button:has-text("Save")');

  await page.waitForTimeout(2000);

  // Verificar que se muestra mensaje de error o NO se guarda exitosamente
  let mensaje = page.locator(".result");
  let isMensajeVisible = await mensaje.isVisible().catch(() => false);

  if (isMensajeVisible) {
    const textoMensaje = await mensaje.textContent();
    console.log("Mensaje mostrado:", textoMensaje?.trim());
    
    // El sistema NO debe permitir guardar solo números
    expect(textoMensaje).not.toContain("The profile has been saved successful");
    console.log("❌ FALLO: El sistema permitió guardar solo números");
  } else {
    console.log("✓ No se mostró mensaje de éxito");
  }

  // 4. Intentar actualizar el campo Address con solo caracteres especiales
  console.log("\n=== Prueba 2: Solo caracteres especiales (!@#$%^&*()_+) ===");
  await page.fill('input[name="address"]', "!@#$%^&*()_+");
  await page.click('button:has-text("Save")');

  await page.waitForTimeout(2000);

  mensaje = page.locator(".result");
  isMensajeVisible = await mensaje.isVisible().catch(() => false);

  if (isMensajeVisible) {
    const textoMensaje = await mensaje.textContent();
    console.log("Mensaje mostrado:", textoMensaje?.trim());
    
    // El sistema NO debe permitir guardar solo caracteres especiales
    expect(textoMensaje).not.toContain("The profile has been saved successful");
    console.log("❌ FALLO: El sistema permitió guardar solo caracteres especiales");
  } else {
    console.log("✓ No se mostró mensaje de éxito");
  }

  // 5. Verificar que si se ingresa alguno de estos, debe mostrar un mensaje de error
  console.log("\n=== Resumen ===");
  console.log("El sistema NO debe permitir el registro si la dirección no cumple:");
  console.log("• Mínimo 6 caracteres");
  console.log("• Al menos 1 mayúscula");
  console.log("• Al menos 1 minúscula");
  console.log("• Al menos 1 símbolo");
});