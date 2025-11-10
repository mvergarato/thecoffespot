import React, { useState } from "react";
import {
  User,
  CreditCard,
  MapPin,
  Package,
  LogOut,
  Save,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function UserProfile() {
  const [activeTab, setActiveTab] = useState("datos");
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMobile = () => setMobileOpen((prev) => !prev);

  const renderContent = () => {
    switch (activeTab) {
      case "datos":
        return (
          <section className="card fade-in">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <User className="h-6 w-6 text-primary" /> Datos personales
            </h2>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="font-medium text-sm">Nombre</label>
                <input type="text" placeholder="Juan" />
              </div>
              <div>
                <label className="font-medium text-sm">Apellidos</label>
                <input type="text" placeholder="Pérez Gómez" />
              </div>
              <div>
                <label className="font-medium text-sm">Email</label>
                <input type="email" placeholder="juan.perez@email.com" />
              </div>
              <div>
                <label className="font-medium text-sm">Teléfono</label>
                <input type="tel" placeholder="+34 612 345 678" />
              </div>
              <div className="md:col-span-2">
                <label className="font-medium text-sm">Descripción</label>
                <textarea
                  rows={3}
                  placeholder="Cuéntanos algo sobre ti..."
                ></textarea>
              </div>
              <div className="md:col-span-2 flex justify-end">
                <Button className="bg-primary text-primary-foreground hover:opacity-90 flex items-center gap-2">
                  <Save className="h-4 w-4" /> Guardar cambios
                </Button>
              </div>
            </form>
          </section>
        );

      case "direcciones":
        return (
          <section className="card fade-in">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <MapPin className="h-6 w-6 text-primary" /> Direcciones
            </h2>
            <div className="space-y-4">
              <div className="border border-border rounded-lg p-4 flex justify-between items-start">
                <div>
                  <p className="font-medium">Casa</p>
                  <p className="text-sm text-muted-foreground">
                    Calle Mayor 123, Madrid, España
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  Editar
                </Button>
              </div>
              <div className="border border-dashed border-border rounded-lg p-4 text-center hover:bg-muted/50 transition cursor-pointer">
                + Añadir nueva dirección
              </div>
            </div>
          </section>
        );

      case "tarjetas":
        return (
          <section className="card fade-in">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <CreditCard className="h-6 w-6 text-primary" /> Métodos de pago
            </h2>
            <div className="space-y-4">
              <div className="border border-border rounded-lg p-4 flex justify-between items-center">
                <div>
                  <p className="font-medium">Visa terminada en 4242</p>
                  <p className="text-sm text-muted-foreground">
                    Expira 08/27 — Juan Pérez
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  Eliminar
                </Button>
              </div>
              <div className="border border-dashed border-border rounded-lg p-4 text-center hover:bg-muted/50 transition cursor-pointer">
                + Añadir nueva tarjeta
              </div>
            </div>
          </section>
        );

      case "pedidos":
        return (
          <section className="card fade-in">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <Package className="h-6 w-6 text-primary" /> Historial de pedidos
            </h2>
            <div className="space-y-4">
              <div className="border border-border rounded-lg p-4 flex justify-between">
                <div>
                  <p className="font-medium">Pedido #10234</p>
                  <p className="text-sm text-muted-foreground">
                    3 productos — 45,90 €
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  Ver detalle
                </Button>
              </div>
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen mt-16 relative bg-[var(--background)] flex">
      {/* ===== SIDEBAR IZQUIERDO ===== */}
      <aside
        className={`fixed md:static top-0 left-0 h-full md:h-auto bg-[var(--card)] border-r border-border flex flex-col p-6 pt-10 w-64 transform transition-transform duration-300 ease-in-out z-40 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div>
          <h2 className="text-xl font-serif font-bold mb-10 text-primary">
            Mi cuenta
          </h2>

          <nav className="flex flex-col gap-4 mt-2">
            {[
              { id: "datos", label: "Datos personales", icon: <User /> },
              { id: "direcciones", label: "Direcciones", icon: <MapPin /> },
              { id: "tarjetas", label: "Métodos de pago", icon: <CreditCard /> },
              { id: "pedidos", label: "Historial de pedidos", icon: <Package /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setMobileOpen(false);
                }}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-left transition-all ${
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "hover:bg-muted"
                }`}
              >
                <span className="h-5 w-5">{tab.icon}</span>
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* CERRAR SESIÓN */}
        <div className="mt-auto mb-18 border-t border-border pt-6">
          <button
            onClick={() => setActiveTab("cerrar")}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg w-full text-left transition-all ${
              activeTab === "cerrar"
                ? "bg-red-600 text-white shadow-sm"
                : "text-red-600 hover:bg-red-100/10"
            }`}
          >
            <LogOut className="h-5 w-5" />
            <span className="font-medium">Cerrar sesión</span>
          </button>
        </div>

        {/* BOTÓN COLAPSO (solo móvil) */}
        <button
          onClick={toggleMobile}
          className={`absolute md:hidden right-[-1.75rem] top-1/2 -translate-y-1/2 bg-primary text-primary-foreground p-2 rounded-full shadow-lg transition-transform duration-300 ${
            mobileOpen ? "rotate-180" : ""
          }`}
          style={{ boxShadow: "0 0 8px rgba(0,0,0,0.3)" }}
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </aside>

      {/* ===== CONTENIDO ===== */}
      <main className="flex-1 grid md:grid-cols-[auto_minmax(0,768px)_auto] w-full justify-center items-start">
        <div className="col-start-2 w-full p-6">{renderContent()}</div>
      </main>

      {/* Overlay móvil */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={() => setMobileOpen(false)}
        ></div>
      )}
    </div>
  );
}
