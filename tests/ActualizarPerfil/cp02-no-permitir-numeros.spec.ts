// tests/ActualizarPerfil/cp02-no-permitir-numeros.spec.ts
import { test, expect } from "@playwright/test";

test.setTimeout(60000);

test("CP02 - Verificar que no se puede actualizar el perfil con números, caracteres especiales o combinación en First Name y Last Name", async ({ page }) => {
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

  // 3. Actualizar los campos de First Name y Last Name con datos inválidos
  await page.waitForSelector('input[name="firstName"]', { timeout: 10000 });

  console.log("Intentando actualizar con datos inválidos...");
  await page.fill('input[name="firstName"]', "Carlos123");
  await page.fill('input[name="lastName"]', "Perez@456");

  // 4. Hacer clic en "Save"
  await page.click('button:has-text("Save")');

  // 5. Verificar que NO se muestre el mensaje de éxito
  await page.waitForTimeout(3000);

  const mensaje = page.locator(".result");
  const isMensajeVisible = await mensaje.isVisible().catch(() => false);

  if (isMensajeVisible) {
    const textoMensaje = await mensaje.textContent();
    console.log("Mensaje mostrado:", textoMensaje?.trim());

    // El sistema NO debe mostrar "The profile has been saved successful"
    // Si lo muestra, este test fallará (marcando el FALLO esperado)
    expect(textoMensaje).not.toContain("The profile has been saved successful");
    console.log("❌ FALLO: El sistema permitió guardar datos con números/caracteres especiales");
  } else {
    // Si no aparece mensaje, verificar que apareció un error
    const errorMsg = page.locator('text=/error/i');
    const hasError = await errorMsg.isVisible().catch(() => false);
    
    if (hasError) {
      const errorText = await errorMsg.textContent();
      console.log("✓ Mensaje de error mostrado:", errorText);
    } else {
      console.log("❌ FALLO: No se mostró mensaje de éxito ni de error");
    }
  }
});