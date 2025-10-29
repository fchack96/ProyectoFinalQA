// tests/RegistroUsuario/cp05-prohibicion-numeros.spec.ts
import { test, expect } from "@playwright/test";

test("CP05 - Prohibición de números en nombres y apellidos", async ({ page }) => {
  // 1. Abrir el sitio web
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 710, height: 735 });

  // 2. Ir a "Register"
  await page.click('text=Register');
  await page.waitForSelector("#username", { timeout: 15000 });

  // 3. Ingresar números en First Name y Last Name
  const timestamp = Date.now();
  
  console.log("Intentando registrar con números en nombres...");

  await page.fill("#username", `user${timestamp}`);
  await page.fill("#firstName", "Juan123");  // Con números
  await page.fill("#lastName", "Perez456");  // Con números
  await page.fill("#password", "Pass123.");
  await page.fill("#confirmPassword", "Pass123.");

  // 4. Intentar registrar
  await page.click('button:has-text("Register")');

  // 5. Verificar si se permite el éxito
  console.log("Verificando si el sistema permite el registro...");
  
  // Esperar un momento para ver la respuesta
  await page.waitForTimeout(3000);
  
  const result = page.locator(".result");
  
  // El sistema NO debe permitir el registro (según tu tabla, esto es un FALLO)
  const isSuccessVisible = await result.isVisible().catch(() => false);
  
  if (isSuccessVisible) {
    const mensaje = await result.textContent();
    console.log("Mensaje mostrado:", mensaje?.trim());
    
    // Este test fallará si el sistema permite el registro con números
    // Esto marca el FALLO esperado según tu tabla
    expect(mensaje).not.toContain("Registration is successful");
    console.log("❌ FALLO: El sistema permitió números en nombres");
  } else {
    console.log("✓ El sistema bloqueó correctamente el registro");
  }
});