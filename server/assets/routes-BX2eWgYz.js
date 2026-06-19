import { useState } from "react";
import { jsxDEV } from "react/jsx-dev-runtime";
import { AlertCircle, Bell, Bot, CalendarDays, Check, ChevronDown, FileText, MessageCircle, Star, Target, TrendingUp, Wallet } from "lucide-react";
//#region src/assets/hero-mei.jpg
var hero_mei_default = "/assets/hero-mei-BulmjkAL.jpg";
//#endregion
//#region src/routes/index.tsx?tsr-split=component
var _jsxFileName = "/tmp/build-iys6d63wx/src/routes/index.tsx?tsr-split=component";
var CHECKOUT_MENSAL = "https://pay.kiwify.com.br/ZsfGtho";
var CHECKOUT_ANUAL = "https://pay.kiwify.com.br/T2dkjYA";
var WHATSAPP_URL = "https://wa.me/556481041446?text=Ol%C3%A1%21%20Quero%20conhecer%20o%20Central%20MEI";
function LandingPage() {
	return /* @__PURE__ */ jsxDEV("main", {
		className: "bg-background text-foreground overflow-x-hidden",
		children: [
			/* @__PURE__ */ jsxDEV(Hero, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 9,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV(Problems, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 10,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV(Solution, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 11,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV(Dashboard, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 12,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV(Benefits, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 13,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV(Testimonials, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 14,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV(Pricing, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 15,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV(FAQ, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 16,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV(Footer, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 17,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV(WhatsAppFloating, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 18,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 8,
		columnNumber: 10
	}, this);
}
function WhatsAppFloating() {
	return /* @__PURE__ */ jsxDEV("a", {
		href: WHATSAPP_URL,
		target: "_blank",
		rel: "noopener",
		"aria-label": "Falar no WhatsApp",
		className: "fixed bottom-6 right-6 z-50 group",
		children: [/* @__PURE__ */ jsxDEV("span", { className: "absolute inset-0 rounded-full pulse-ring" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 23,
			columnNumber: 7
		}, this), /* @__PURE__ */ jsxDEV("span", {
			className: "relative flex items-center gap-2 rounded-full bg-[#25D366] text-white pl-4 pr-5 py-3 shadow-2xl shadow-emerald-900/30 transition-all duration-300 group-hover:scale-105 group-hover:pr-6",
			children: [/* @__PURE__ */ jsxDEV(MessageCircle, { className: "size-5 fill-white" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 25,
				columnNumber: 9
			}, this), /* @__PURE__ */ jsxDEV("span", {
				className: "font-semibold text-sm hidden sm:inline",
				children: "Falar no WhatsApp"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 26,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 24,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 22,
		columnNumber: 10
	}, this);
}
function Hero() {
	return /* @__PURE__ */ jsxDEV("section", {
		className: "bg-hero-gradient relative overflow-hidden text-white",
		children: [
			/* @__PURE__ */ jsxDEV("div", {
				className: "absolute inset-0 opacity-[0.12] pointer-events-none",
				style: {
					backgroundImage: "radial-gradient(rgba(255,255,255,.6) 1px, transparent 1px)",
					backgroundSize: "22px 22px"
				}
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 33,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", { className: "absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full bg-emerald-400/20 blur-3xl" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 38,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", { className: "absolute -bottom-32 -left-32 w-[480px] h-[480px] rounded-full bg-blue-400/20 blur-3xl" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 39,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ jsxDEV("div", {
				className: "relative mx-auto max-w-6xl px-6 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center",
				children: [/* @__PURE__ */ jsxDEV("div", {
					className: "fade-up",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex gap-2 mb-6",
							children: [/* @__PURE__ */ jsxDEV("span", {
								className: "inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur px-3 py-1 text-xs font-medium ring-1 ring-white/20",
								children: [/* @__PURE__ */ jsxDEV("span", { className: "size-1.5 rounded-full bg-emerald-400 animate-pulse" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 45,
									columnNumber: 15
								}, this), " 100% Online"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 44,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: "inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur px-3 py-1 text-xs font-medium ring-1 ring-white/20",
								children: "Feito para MEI"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 47,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 43,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("h1", {
							className: "font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold leading-[1.02] tracking-tight",
							children: [
								"O aplicativo completo para quem é MEI e quer",
								" ",
								/* @__PURE__ */ jsxDEV("span", {
									className: "text-brand-green-grad",
									children: "organizar, economizar e crescer."
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 53,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 51,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("p", {
							className: "mt-6 text-lg text-white/80 max-w-xl leading-relaxed",
							children: "Controle impostos, DAS, faturamento, despesas e notas fiscais em um único lugar. Sem planilhas, sem complicação, sem surpresa no fim do mês."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 55,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "mt-8 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ jsxDEV("a", {
								href: CHECKOUT_ANUAL,
								className: "btn-shine inline-flex items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-emerald-900/40",
								children: "QUERO CONHECER O CENTRAL MEI"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 60,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("a", {
								href: WHATSAPP_URL,
								target: "_blank",
								rel: "noopener",
								className: "btn-shine inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/15 backdrop-blur ring-1 ring-white/25 px-6 py-4 text-base font-semibold text-white",
								children: [/* @__PURE__ */ jsxDEV(MessageCircle, { className: "size-5" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 64,
									columnNumber: 15
								}, this), " WhatsApp"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 63,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 59,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("ul", {
							className: "mt-8 grid sm:grid-cols-2 gap-y-3 gap-x-6 text-sm text-white/90",
							children: [
								"Controle financeiro simplificado",
								"Lembretes automáticos do DAS",
								"Emissão de notas fiscais",
								"Consultor IA para dúvidas",
								"Histórico completo de receitas"
							].map((t) => /* @__PURE__ */ jsxDEV("li", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ jsxDEV(Check, { className: "size-4 text-emerald-300" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 69,
										columnNumber: 17
									}, this),
									" ",
									t
								]
							}, t, true, {
								fileName: _jsxFileName,
								lineNumber: 68,
								columnNumber: 183
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 67,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 42,
					columnNumber: 9
				}, this), /* @__PURE__ */ jsxDEV("div", {
					className: "relative",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "relative float-soft",
							children: [/* @__PURE__ */ jsxDEV("div", { className: "absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-emerald-400/30 to-blue-400/30 blur-2xl" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 76,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "relative rounded-3xl overflow-hidden ring-1 ring-white/25 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)]",
								children: /* @__PURE__ */ jsxDEV("img", {
									src: hero_mei_default,
									alt: "Usuário do Central MEI",
									width: 800,
									height: 800,
									className: "w-full h-auto"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 78,
									columnNumber: 15
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 77,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 75,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "absolute -top-4 left-4 bg-white text-foreground rounded-2xl shadow-xl px-4 py-2.5 float-badge",
							children: /* @__PURE__ */ jsxDEV("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "size-6 rounded-full bg-emerald-500 grid place-items-center",
									children: /* @__PURE__ */ jsxDEV(Check, {
										className: "size-3.5 text-white",
										strokeWidth: 3
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 84,
										columnNumber: 17
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 83,
									columnNumber: 15
								}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("div", {
									className: "font-bold text-sm",
									children: "DAS pago"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 87,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("div", {
									className: "text-[11px] text-muted-foreground",
									children: "vence em 34 dias"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 88,
									columnNumber: 17
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 86,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 82,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 81,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "absolute -bottom-4 right-4 bg-white text-foreground rounded-2xl shadow-xl px-4 py-2.5 float-badge-delay",
							children: [/* @__PURE__ */ jsxDEV("div", {
								className: "text-[10px] uppercase tracking-wider text-muted-foreground",
								children: "Receita do mês"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 93,
								columnNumber: 13
							}, this), /* @__PURE__ */ jsxDEV("div", {
								className: "font-extrabold text-emerald-600 text-lg",
								children: "R$ 6.230,00"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 94,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 92,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 74,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 41,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 31,
		columnNumber: 10
	}, this);
}
function Problems() {
	return /* @__PURE__ */ jsxDEV("section", {
		className: "py-20 px-6 bg-gradient-to-b from-white to-accent/40",
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "mx-auto max-w-5xl text-center",
			children: [
				/* @__PURE__ */ jsxDEV("h2", {
					className: "text-3xl sm:text-4xl font-extrabold",
					children: "Ser MEI não deveria ser tão complicado."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 104,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("p", {
					className: "mt-3 text-muted-foreground",
					children: "A correria do dia a dia faz qualquer microempreendedor passar por isso:"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 105,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4",
					children: [
						"Esquecer de pagar o DAS",
						"Não saber quanto faturou",
						"Misturar dinheiro pessoal e empresarial",
						"Perder o prazo da declaração anual",
						"Não saber emitir nota fiscal",
						"Medo de ultrapassar o limite do MEI"
					].map((t) => /* @__PURE__ */ jsxDEV("div", {
						className: "card-lift flex items-center gap-3 bg-card border border-border rounded-2xl px-5 py-4 text-left shadow-sm",
						children: [/* @__PURE__ */ jsxDEV(AlertCircle, { className: "size-5 text-destructive shrink-0" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 108,
							columnNumber: 15
						}, this), /* @__PURE__ */ jsxDEV("span", {
							className: "text-sm font-medium",
							children: t
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 109,
							columnNumber: 15
						}, this)]
					}, t, true, {
						fileName: _jsxFileName,
						lineNumber: 107,
						columnNumber: 27
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 106,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 103,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 102,
		columnNumber: 10
	}, this);
}
function Solution() {
	const features = [
		{
			icon: FileText,
			title: "Emissão de Nota Fiscal",
			desc: "Emita notas fiscais em poucos cliques, direto do celular."
		},
		{
			icon: Wallet,
			title: "Controle Financeiro",
			desc: "Receitas e despesas organizadas automaticamente."
		},
		{
			icon: CalendarDays,
			title: "Calendário Fiscal",
			desc: "Nunca mais perca um prazo importante do seu MEI."
		},
		{
			icon: TrendingUp,
			title: "Acompanhamento de Faturamento",
			desc: "Veja em tempo real quanto falta para o limite anual."
		},
		{
			icon: Bot,
			title: "Consultor IA",
			desc: "Tire dúvidas com uma IA treinada para o MEI."
		},
		{
			icon: Bell,
			title: "Alertas Inteligentes",
			desc: "Avisos sobre vencimentos e oportunidades."
		},
		{
			icon: Target,
			title: "Meta de Crescimento",
			desc: "Defina e acompanhe suas metas de crescimento."
		}
	];
	return /* @__PURE__ */ jsxDEV("section", {
		className: "py-20 px-6 bg-gradient-to-b from-emerald-50/40 to-white",
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "mx-auto max-w-6xl",
			children: [
				/* @__PURE__ */ jsxDEV("p", {
					className: "text-center text-xs font-bold tracking-[0.25em] text-emerald-600",
					children: "A SOLUÇÃO"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 147,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("h2", {
					className: "mt-2 text-center text-3xl sm:text-5xl font-extrabold text-[oklch(0.22_0.08_255)]",
					children: "Conheça o Central MEI"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 148,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("p", {
					className: "mt-3 text-center text-muted-foreground max-w-2xl mx-auto",
					children: "O Central MEI foi criado para ajudar microempreendedores a manterem tudo organizado em um único lugar. Sem precisar entender de contabilidade. Sem depender de planilhas. Sem perder tempo."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 149,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5",
					children: features.map(({ icon: Icon, title, desc }) => /* @__PURE__ */ jsxDEV("div", {
						className: "card-lift bg-card border border-border rounded-2xl p-6 shadow-sm",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "size-12 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 grid place-items-center text-white shadow-md shadow-emerald-900/20",
								children: /* @__PURE__ */ jsxDEV(Icon, { className: "size-6" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 160,
									columnNumber: 17
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 159,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("h3", {
								className: "mt-5 font-extrabold text-lg text-[oklch(0.22_0.08_255)]",
								children: title
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 162,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: desc
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 163,
								columnNumber: 15
							}, this)
						]
					}, title, true, {
						fileName: _jsxFileName,
						lineNumber: 158,
						columnNumber: 15
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 153,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 146,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 145,
		columnNumber: 10
	}, this);
}
function Dashboard() {
	return /* @__PURE__ */ jsxDEV("section", {
		className: "py-20 px-6 bg-accent/40",
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "mx-auto max-w-6xl grid lg:grid-cols-2 gap-12 items-center",
			children: [/* @__PURE__ */ jsxDEV("div", { children: [
				/* @__PURE__ */ jsxDEV("p", {
					className: "text-xs font-bold tracking-[0.25em] text-emerald-600",
					children: "DEMONSTRAÇÃO"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 173,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("h2", {
					className: "mt-2 text-3xl sm:text-4xl font-extrabold",
					children: "Tudo do seu negócio em uma única tela"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 174,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("p", {
					className: "mt-3 text-muted-foreground",
					children: "Um painel intuitivo que mostra exatamente o que importa para o seu MEI."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 175,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ jsxDEV("ul", {
					className: "mt-6 grid sm:grid-cols-2 gap-3",
					children: [
						"Saldo do MEI",
						"Próximo DAS",
						"Receita mensal",
						"Limite anual do MEI",
						"Notas emitidas",
						"Consultor IA"
					].map((t) => /* @__PURE__ */ jsxDEV("li", {
						className: "flex items-center gap-2 text-sm",
						children: [
							/* @__PURE__ */ jsxDEV(Check, { className: "size-4 text-emerald-600" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 178,
								columnNumber: 17
							}, this),
							" ",
							t
						]
					}, t, true, {
						fileName: _jsxFileName,
						lineNumber: 177,
						columnNumber: 130
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 176,
					columnNumber: 11
				}, this)
			] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 172,
				columnNumber: 9
			}, this), /* @__PURE__ */ jsxDEV("div", {
				className: "relative",
				children: /* @__PURE__ */ jsxDEV("div", {
					className: "float-soft rounded-2xl bg-gradient-to-br from-emerald-900 to-emerald-700 p-6 text-white shadow-2xl",
					children: [
						/* @__PURE__ */ jsxDEV("div", {
							className: "flex justify-between items-center",
							children: [/* @__PURE__ */ jsxDEV("span", {
								className: "text-xs text-white/70",
								children: "Dashboard MEI"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 185,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("span", {
								className: "text-[10px] bg-white/10 rounded-full px-2 py-0.5",
								children: "Ao vivo"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 186,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 184,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("div", {
							className: "grid grid-cols-3 gap-3 mt-5",
							children: [
								{
									l: "Receita",
									v: "R$ 6.250"
								},
								{
									l: "Saldo",
									v: "R$ 4.110"
								},
								{
									l: "DAS",
									v: "34d"
								}
							].map((s) => /* @__PURE__ */ jsxDEV("div", {
								className: "bg-white/10 rounded-lg p-3",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "text-[10px] text-white/60",
									children: s.l
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 199,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("div", {
									className: "font-bold text-sm mt-1",
									children: s.v
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 200,
									columnNumber: 19
								}, this)]
							}, s.l, true, {
								fileName: _jsxFileName,
								lineNumber: 198,
								columnNumber: 25
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 188,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ jsxDEV("svg", {
							viewBox: "0 0 300 100",
							className: "mt-5 w-full",
							children: [/* @__PURE__ */ jsxDEV("path", {
								d: "M0,80 C40,60 70,70 100,50 C140,30 180,40 220,25 C250,15 280,20 300,10",
								stroke: "oklch(0.85 0.20 140)",
								strokeWidth: "2.5",
								fill: "none"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 204,
								columnNumber: 15
							}, this), /* @__PURE__ */ jsxDEV("path", {
								d: "M0,80 C40,60 70,70 100,50 C140,30 180,40 220,25 C250,15 280,20 300,10 L300,100 L0,100 Z",
								fill: "oklch(0.85 0.20 140 / 0.2)"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 205,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 203,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 183,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 182,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 171,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 170,
		columnNumber: 10
	}, this);
}
function Benefits() {
	return /* @__PURE__ */ jsxDEV("section", {
		className: "bg-band-gradient py-20 px-6 text-white relative overflow-hidden",
		children: [/* @__PURE__ */ jsxDEV("div", {
			className: "absolute inset-0 opacity-[0.10] pointer-events-none",
			style: {
				backgroundImage: "radial-gradient(rgba(255,255,255,.6) 1px, transparent 1px)",
				backgroundSize: "22px 22px"
			}
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 215,
			columnNumber: 7
		}, this), /* @__PURE__ */ jsxDEV("div", {
			className: "relative mx-auto max-w-5xl",
			children: [/* @__PURE__ */ jsxDEV("h2", {
				className: "text-center text-3xl sm:text-4xl font-extrabold",
				children: "Tudo que o MEI precisa em um só aplicativo"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 220,
				columnNumber: 9
			}, this), /* @__PURE__ */ jsxDEV("div", {
				className: "mt-10 grid sm:grid-cols-2 gap-3",
				children: [
					"Organize receitas e despesas",
					"Controle o faturamento anual",
					"Evite multas e atrasos",
					"Receba alertas automáticos",
					"Consulte informações rapidamente",
					"Tenha mais controle sobre seu negócio",
					"Ganhe tempo para vender mais"
				].map((t) => /* @__PURE__ */ jsxDEV("div", {
					className: "flex items-center gap-3 bg-white/10 backdrop-blur border border-white/20 rounded-full px-5 py-3 transition hover:bg-white/15 hover:scale-[1.02]",
					children: [
						/* @__PURE__ */ jsxDEV(Check, { className: "size-5 text-emerald-200" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 223,
							columnNumber: 15
						}, this),
						" ",
						/* @__PURE__ */ jsxDEV("span", {
							className: "text-sm font-medium",
							children: t
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 223,
							columnNumber: 61
						}, this)
					]
				}, t, true, {
					fileName: _jsxFileName,
					lineNumber: 222,
					columnNumber: 27
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 221,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 219,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 214,
		columnNumber: 10
	}, this);
}
function Testimonials() {
	return /* @__PURE__ */ jsxDEV("section", {
		className: "py-20 px-6",
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "mx-auto max-w-6xl",
			children: [
				/* @__PURE__ */ jsxDEV("h2", {
					className: "text-center text-3xl sm:text-4xl font-extrabold",
					children: "Quem usa, recomenda"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 245,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("p", {
					className: "mt-2 text-center text-muted-foreground",
					children: "Veja o que os microempreendedores estão dizendo:"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 246,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "mt-10 grid md:grid-cols-3 gap-5",
					children: [
						{
							name: "Marcelo",
							role: "Barbeiro",
							text: "Acabou comigo aquela papelada toda. O Central MEI me deu uma clareza que eu nunca tive antes."
						},
						{
							name: "Fernanda",
							role: "Confeiteira",
							text: "Nunca mais esqueci o DAS. Os alertas são incríveis e a app é simples de usar."
						},
						{
							name: "Carlos",
							role: "Prestador de serviços",
							text: "Triplicou o quanto meu negócio rende na semana. Recomendo pra todo MEI que quer crescer."
						}
					].map((t) => /* @__PURE__ */ jsxDEV("div", {
						className: "card-lift bg-card border border-border rounded-2xl p-6 shadow-sm",
						children: [
							/* @__PURE__ */ jsxDEV("div", {
								className: "flex gap-0.5 text-amber-400",
								children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ jsxDEV(Star, { className: "size-4 fill-current" }, i, false, {
									fileName: _jsxFileName,
									lineNumber: 252,
									columnNumber: 30
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 249,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "mt-4 text-sm leading-relaxed italic",
								children: [
									"\"",
									t.text,
									"\""
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 254,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "mt-5 flex items-center gap-3",
								children: [/* @__PURE__ */ jsxDEV("div", {
									className: "size-10 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 grid place-items-center text-white font-bold text-sm",
									children: t.name[0]
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 256,
									columnNumber: 17
								}, this), /* @__PURE__ */ jsxDEV("div", { children: [/* @__PURE__ */ jsxDEV("div", {
									className: "font-semibold text-sm",
									children: t.name
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 260,
									columnNumber: 19
								}, this), /* @__PURE__ */ jsxDEV("div", {
									className: "text-xs text-muted-foreground",
									children: t.role
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 261,
									columnNumber: 19
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 259,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 255,
								columnNumber: 15
							}, this)
						]
					}, t.name, true, {
						fileName: _jsxFileName,
						lineNumber: 248,
						columnNumber: 27
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 247,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 244,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 243,
		columnNumber: 10
	}, this);
}
function Pricing() {
	return /* @__PURE__ */ jsxDEV("section", {
		id: "planos",
		className: "py-20 px-6 bg-accent/40",
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "mx-auto max-w-5xl",
			children: [
				/* @__PURE__ */ jsxDEV("p", {
					className: "text-center text-xs font-bold tracking-[0.25em] text-emerald-600",
					children: "PLANOS"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 272,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("h2", {
					className: "mt-2 text-center text-3xl sm:text-4xl font-extrabold",
					children: "Escolha o plano ideal para o seu MEI"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 273,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("p", {
					className: "mt-3 text-center text-muted-foreground",
					children: "Comece hoje mesmo. Sem fidelidade complicada, com suporte de verdade."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 274,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "mt-12 grid md:grid-cols-2 gap-6",
					children: [/* @__PURE__ */ jsxDEV("div", {
						className: "card-lift bg-card rounded-3xl p-8 border border-border shadow-sm",
						children: [
							/* @__PURE__ */ jsxDEV("h3", {
								className: "text-2xl font-extrabold",
								children: "Mensal"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 278,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: "Ideal para começar a organizar seu MEI agora."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 279,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "mt-8 flex items-baseline gap-1",
								children: [
									/* @__PURE__ */ jsxDEV("span", {
										className: "text-lg font-semibold",
										children: "R$"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 281,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("span", {
										className: "text-5xl font-extrabold",
										children: "29,90"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 282,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("span", {
										className: "text-muted-foreground",
										children: "/mês"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 283,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 280,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("ul", {
								className: "mt-8 space-y-3 text-sm",
								children: [
									"Acesso completo ao Central MEI",
									"Controle financeiro e DAS",
									"Emissão de notas fiscais",
									"Consultor IA e suporte"
								].map((f) => /* @__PURE__ */ jsxDEV("li", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ jsxDEV(Check, { className: "size-4 text-emerald-600" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 286,
											columnNumber: 191
										}, this),
										" ",
										f
									]
								}, f, true, {
									fileName: _jsxFileName,
									lineNumber: 286,
									columnNumber: 143
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 285,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("a", {
								href: CHECKOUT_MENSAL,
								target: "_blank",
								rel: "noopener",
								className: "btn-shine mt-8 block text-center rounded-full border-2 border-emerald-600 text-emerald-700 font-semibold py-3.5 hover:bg-emerald-600 hover:text-white",
								children: "Assinar plano mensal"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 288,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 277,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: "card-lift relative bg-card rounded-3xl p-8 border-2 border-emerald-500 shadow-xl shadow-emerald-900/10",
						children: [
							/* @__PURE__ */ jsxDEV("span", {
								className: "absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg shadow-emerald-900/30",
								children: "★ MAIS POPULAR"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 294,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("h3", {
								className: "text-2xl font-extrabold",
								children: "Anual"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 297,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: "Melhor custo-benefício: economize pagando uma vez por ano."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 298,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("div", {
								className: "mt-8 flex items-baseline gap-1",
								children: [
									/* @__PURE__ */ jsxDEV("span", {
										className: "text-lg font-semibold",
										children: "R$"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 300,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("span", {
										className: "text-5xl font-extrabold",
										children: "97"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 301,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ jsxDEV("span", {
										className: "text-muted-foreground",
										children: "/ano"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 302,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 299,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("ul", {
								className: "mt-8 space-y-3 text-sm",
								children: [
									"Tudo do plano mensal",
									"Economia de mais de 70%",
									"Prioridade no suporte",
									"Atualizações inclusas"
								].map((f) => /* @__PURE__ */ jsxDEV("li", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ jsxDEV(Check, { className: "size-4 text-emerald-600" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 305,
											columnNumber: 175
										}, this),
										" ",
										f
									]
								}, f, true, {
									fileName: _jsxFileName,
									lineNumber: 305,
									columnNumber: 127
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 304,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ jsxDEV("a", {
								href: CHECKOUT_ANUAL,
								target: "_blank",
								rel: "noopener",
								className: "btn-shine mt-8 block text-center rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold py-3.5 shadow-lg shadow-emerald-900/20",
								children: "Assinar plano anual"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 307,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 293,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 276,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 271,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 270,
		columnNumber: 10
	}, this);
}
function FAQ() {
	const items = [
		{
			q: "Funciona no celular?",
			a: "Sim! O Central MEI funciona perfeitamente em qualquer celular, tablet ou computador, direto pelo navegador."
		},
		{
			q: "Preciso instalar?",
			a: "Não. É 100% online. Basta fazer login e usar imediatamente, sem instalação."
		},
		{
			q: "Serve para qualquer MEI?",
			a: "Sim, atende todos os ramos de atividade do MEI, de prestadores de serviço a comércio."
		},
		{
			q: "Ajuda com o DAS?",
			a: "Sim. Você recebe lembretes automáticos e acompanha vencimentos no calendário fiscal."
		},
		{
			q: "Possui suporte?",
			a: "Sim, oferecemos suporte humano e Consultor IA disponível 24h para tirar suas dúvidas."
		}
	];
	const [open, setOpen] = useState(0);
	return /* @__PURE__ */ jsxDEV("section", {
		className: "py-20 px-6",
		children: /* @__PURE__ */ jsxDEV("div", {
			className: "mx-auto max-w-3xl",
			children: [/* @__PURE__ */ jsxDEV("h2", {
				className: "text-center text-3xl sm:text-4xl font-extrabold",
				children: "Perguntas frequentes"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 335,
				columnNumber: 9
			}, this), /* @__PURE__ */ jsxDEV("div", {
				className: "mt-10 space-y-3",
				children: items.map((it, i) => /* @__PURE__ */ jsxDEV("div", {
					className: "bg-card border border-border rounded-2xl overflow-hidden transition hover:border-emerald-300",
					children: [/* @__PURE__ */ jsxDEV("button", {
						onClick: () => setOpen(open === i ? null : i),
						className: "w-full flex items-center justify-between p-5 text-left font-medium",
						children: [it.q, /* @__PURE__ */ jsxDEV(ChevronDown, { className: `size-5 transition-transform duration-300 ${open === i ? "rotate-180 text-emerald-600" : ""}` }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 340,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 338,
						columnNumber: 15
					}, this), /* @__PURE__ */ jsxDEV("div", {
						className: `grid transition-all duration-300 ${open === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`,
						children: /* @__PURE__ */ jsxDEV("div", {
							className: "overflow-hidden",
							children: /* @__PURE__ */ jsxDEV("p", {
								className: "px-5 pb-5 text-sm text-muted-foreground",
								children: it.a
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 344,
								columnNumber: 19
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 343,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 342,
						columnNumber: 15
					}, this)]
				}, i, true, {
					fileName: _jsxFileName,
					lineNumber: 337,
					columnNumber: 33
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 336,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 334,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 333,
		columnNumber: 10
	}, this);
}
function Footer() {
	return /* @__PURE__ */ jsxDEV("footer", {
		className: "bg-hero-gradient text-white py-14 px-6 text-center relative overflow-hidden",
		children: [/* @__PURE__ */ jsxDEV("div", {
			className: "absolute inset-0 opacity-[0.10] pointer-events-none",
			style: {
				backgroundImage: "radial-gradient(rgba(255,255,255,.6) 1px, transparent 1px)",
				backgroundSize: "22px 22px"
			}
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 354,
			columnNumber: 7
		}, this), /* @__PURE__ */ jsxDEV("div", {
			className: "relative",
			children: [
				/* @__PURE__ */ jsxDEV("h3", {
					className: "text-2xl font-extrabold",
					children: "Central MEI"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 359,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("p", {
					className: "mt-1 text-sm text-white/70",
					children: "Controle. Organização. Crescimento."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 360,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "mt-6 flex flex-wrap justify-center gap-3",
					children: [/* @__PURE__ */ jsxDEV("a", {
						href: CHECKOUT_ANUAL,
						target: "_blank",
						rel: "noopener",
						className: "btn-shine inline-flex rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 px-7 py-3 font-semibold shadow-lg shadow-emerald-900/30",
						children: "QUERO CONHECER O CENTRAL MEI"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 362,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("a", {
						href: WHATSAPP_URL,
						target: "_blank",
						rel: "noopener",
						className: "btn-shine inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold shadow-lg",
						children: [/* @__PURE__ */ jsxDEV(MessageCircle, { className: "size-5" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 366,
							columnNumber: 13
						}, this), " WhatsApp"]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 365,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 361,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("div", {
					className: "mt-8 text-xs text-white/60 space-x-4",
					children: [/* @__PURE__ */ jsxDEV("a", {
						href: "#",
						className: "hover:text-white transition",
						children: "Termos de Uso"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 370,
						columnNumber: 11
					}, this), /* @__PURE__ */ jsxDEV("a", {
						href: "#",
						className: "hover:text-white transition",
						children: "Política de Privacidade"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 371,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 369,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ jsxDEV("p", {
					className: "mt-3 text-xs text-white/50",
					children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" Central MEI. Todos os direitos reservados."
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 373,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 358,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 353,
		columnNumber: 10
	}, this);
}
//#endregion
export { LandingPage as component };
