// tests/ActualizarPerfil/cp04-campo-address-limite.spec.ts
import { test, expect } from "@playwright/test";

test.setTimeout(60000);

test("CP04 - Verificar que el campo Address no crezca excesivamente cuando se ingresa un texto largo", async ({ page }) => {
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

  // 3. Localizar campo Address y obtener tamaño inicial
  await page.waitForSelector('input[name="address"]', { timeout: 10000 });
  
  const addressField = page.locator('input[name="address"]');
  
  // Obtener dimensiones iniciales del campo
  const initialBox = await addressField.boundingBox();
  console.log("Tamaño inicial del campo Address:", initialBox);

  // 4. Ingresar un texto largo (más de 300 caracteres)
  const textoLargo = "A".repeat(350);
  console.log("Ingresando texto de", textoLargo.length, "caracteres...");

  await page.fill('input[name="address"]', textoLargo);

  // 5. Ingresar un texto largo
  await page.waitForTimeout(1000);

  // 6. Obtener el tamaño final del campo Address
  const finalBox = await addressField.boundingBox();
  console.log("Tamaño final del campo Address:", finalBox);

  // 7. Validar que el campo no crezca más de 300px
  if (initialBox && finalBox) {
    const widthDiff = finalBox.width - initialBox.width;
    console.log("Diferencia de ancho:", widthDiff, "px");

    // El campo Address no debe expandirse de manera excesiva
    // Si crece más de 300px, se marca como fallo
    expect(widthDiff).toBeLessThan(300);

    // Verificar que el tamaño del campo permanece con el tamaño predefinido (84px aproximadamente)
    console.log("Ancho del campo:", finalBox.width, "px");
    
    // El campo no debe crecer excesivamente
    if (widthDiff > 300) {
      console.log("❌ FALLO: El campo creció más de 300px");
    } else {
      console.log("✓ El campo Address mantiene su tamaño apropiado");
    }
  }
});