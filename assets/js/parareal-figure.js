/*
 * Home page figure: the parareal algorithm on a damped oscillator
 *
 *   u'' + 0.2 u' + u = 0,   u(0) = 1,  u'(0) = 0,   0 <= t <= 12
 *
 * with 8 time slices. The coarse solver G takes two implicit Euler steps per
 * slice, the fine solver F takes 64 Runge-Kutta 4 steps. At iteration k the
 * fine solver runs on every slice from the current starting values U_n^k:
 *
 *   U_{n+1}^{k+1} = G(U_n^{k+1}) + F(U_n^k) - G(U_n^k)
 */
(function (root) {
  "use strict";

  var DAMPING = 0.2;
  var HORIZON = 12;
  var SLICES = 8;
  var COARSE_STEPS = 2;
  var FINE_STEPS = 64;
  var WIDTH = 1000;
  var HEIGHT = 240;
  var LO = -1.0;
  var HI = 1.12;

  // One coarse solve over a slice (implicit Euler).
  function coarse(u) {
    var h = HORIZON / SLICES / COARSE_STEPS;
    var x = u[0];
    var v = u[1];
    for (var i = 0; i < COARSE_STEPS; i++) {
      v = (v - h * x) / (1 + DAMPING * h + h * h);
      x = x + h * v;
    }
    return [x, v];
  }

  // One fine solve over a slice (RK4), keeping every step for the drawing.
  function fine(u) {
    var h = HORIZON / SLICES / FINE_STEPS;
    var path = [u];
    function f(w) {
      return [w[1], -w[0] - DAMPING * w[1]];
    }
    function move(w, k, s) {
      return [w[0] + s * k[0], w[1] + s * k[1]];
    }
    for (var i = 0; i < FINE_STEPS; i++) {
      var k1 = f(u);
      var k2 = f(move(u, k1, h / 2));
      var k3 = f(move(u, k2, h / 2));
      var k4 = f(move(u, k3, h));
      u = [u[0] + (h / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), u[1] + (h / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])];
      path.push(u);
    }
    return path;
  }

  function last(path) {
    return path[path.length - 1];
  }

  // Starting values of the slices after `iterations` parareal iterations.
  function parareal(iterations) {
    var U = [[1, 0]];
    var n;
    for (n = 0; n < SLICES; n++) U.push(coarse(U[n]));
    for (var k = 0; k < iterations; k++) {
      var next = [[1, 0]];
      for (n = 0; n < SLICES; n++) {
        var g = coarse(next[n]);
        var f = last(fine(U[n]));
        var old = coarse(U[n]);
        next.push([g[0] + f[0] - old[0], g[1] + f[1] - old[1]]);
      }
      U = next;
    }
    return U;
  }

  // The fine solver run in sequence over the whole interval.
  function sequential() {
    var paths = [];
    var u = [1, 0];
    for (var n = 0; n < SLICES; n++) {
      var path = fine(u);
      paths.push(path);
      u = last(path);
    }
    return paths;
  }

  function toY(x) {
    return (HEIGHT - ((x - LO) / (HI - LO)) * HEIGHT).toFixed(1);
  }

  function toX(n, i) {
    return (((n + i / FINE_STEPS) / SLICES) * WIDTH).toFixed(1);
  }

  function pathData(paths, joined) {
    var d = "";
    paths.forEach(function (path, n) {
      for (var i = 0; i <= FINE_STEPS; i += 2) {
        d += (i || (joined && n) ? "L" : "M") + toX(n, i) + " " + toY(path[i][0]);
      }
    });
    return d;
  }

  function draw(iterations) {
    var U = parareal(iterations);
    var exact = sequential();
    var slices = [];
    var dots = "";
    var error = 0;
    for (var n = 0; n <= SLICES; n++) {
      var reference = n < SLICES ? exact[n][0] : last(exact[SLICES - 1]);
      error = Math.max(error, Math.abs(U[n][0] - reference[0]));
      // Zero-length segments with round caps draw dots that do not stretch.
      dots += "M" + toX(n, 0) + " " + toY(U[n][0]) + "h0";
      if (n < SLICES) slices.push(fine(U[n]));
    }
    return { fine: pathData(slices, false), exact: pathData(exact, true), dots: dots, error: error.toFixed(3) };
  }

  root.PararealFigure = { draw: draw };

  if (typeof document === "undefined") return;

  document.querySelectorAll("figure.paths").forEach(function (figure) {
    var buttons = figure.querySelectorAll("button[data-iteration]");
    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        var result = draw(Number(button.dataset.iteration));
        figure.querySelector(".paths-fine").setAttribute("d", result.fine);
        figure.querySelector(".paths-dots").setAttribute("d", result.dots);
        figure.querySelector("[data-error]").textContent = result.error;
        buttons.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === button));
        });
      });
    });
    figure.querySelector(".paths-controls").hidden = false;
  });
})(typeof window === "undefined" ? globalThis : window);
