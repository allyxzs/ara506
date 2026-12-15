#!/usr/bin/env python3
"""Gera assets/print.png e assets/demo.gif (820x460): prancha em papel
milimetrado com fita métrica, capacete, planta cotada e barras das etapas,
com os números reais da demo. O GIF anima o avanço contando até 31,0%,
a fita preenchendo, as barras crescendo e o carimbo descendo."""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 820, 460
MONO = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"
MONO_B = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"

TINTA = (35, 64, 79)
SUAVE = (76, 102, 117)
AMARELO = (242, 183, 5)
LARANJA = (217, 108, 39)
AZUL = (143, 176, 192)

# (rótulo curto, previsto, realizado, % concluído) — dados reais da demo
ETAPAS = [
    ("1 Demolição", 2800, 2900, 100),
    ("2 Hidrául./elétr.", 6380, 6100, 100),
    ("3 Alvenaria", 7500, 3800, 60),
    ("4 Revestimento", 8294, 2100, 25),
    ("5 Pintura", 4600, 0, 0),
    ("6 Marcenaria", 21200, 0, 0),
]
MAIOR = max(e[1] for e in ETAPAS)


def fonte(tam, bold=False):
    try:
        return ImageFont.truetype(MONO_B if bold else MONO, tam)
    except OSError:
        return ImageFont.load_default()


def capacete(d, cx, cy, escala=1.0):
    """Capacete amarelo: casco, crista central e aba."""
    r = 40 * escala
    d.pieslice([cx - r, cy - r, cx + r, cy + r], 180, 360,
               fill=AMARELO, outline=(138, 109, 0), width=3)
    d.rounded_rectangle([cx - 9 * escala, cy - r - 4, cx + 9 * escala, cy + 2],
                        8, fill=(247, 201, 72), outline=(138, 109, 0), width=3)
    d.rounded_rectangle([cx - r - 16 * escala, cy - 2, cx + r + 16 * escala, cy + 11 * escala],
                        6, fill=(224, 164, 0), outline=(138, 109, 0), width=3)
    d.arc([cx - r + 10, cy - r + 8, cx + r - 18, cy + r - 14], 185, 250,
          fill=(255, 243, 196), width=5)


def cena(t):
    """t em 0..1: progresso da animação."""
    img = Image.new("RGB", (W, H), (61, 74, 79))
    d = ImageDraw.Draw(img)
    # folha milimetrada
    d.rectangle([50, 20, 770, 440], fill=(247, 243, 227), outline=(203, 191, 157), width=2)
    for x in range(70, 770, 20):
        d.line([x, 20, x, 440], fill=(179, 201, 212) if x % 100 == 50 else (215, 226, 232), width=1)
    for y in range(40, 440, 20):
        d.line([50, y, 770, y], fill=(179, 201, 212) if y % 100 == 40 else (215, 226, 232), width=1)
    # fita métrica do avanço
    d.rectangle([50, 20, 770, 54], fill=AMARELO, outline=(138, 109, 0), width=2)
    d.rectangle([50, 20, 50 + 720 * 0.310 * t, 54], fill=LARANJA)
    for i in range(11):
        x = 50 + i * 72
        d.line([x, 20, x, 34], fill=(92, 74, 0), width=2)
        if i < 8:  # 80/90/100 ficam sob a etiqueta do avanço
            d.text((x + 3, 38), str(i * 10), font=fonte(11, True), fill=(92, 74, 0))
    for i in range(51):
        x = 50 + i * 14.4
        d.line([x, 20, x, 28], fill=(92, 74, 0), width=1)
    avanco = 31.0 * t
    d.rectangle([612, 24, 764, 50], fill=(247, 243, 227), outline=(138, 109, 0), width=1)
    d.text((688, 37), f"avanço {avanco:.1f}%".replace(".", ","), font=fonte(15, True),
           fill=(61, 48, 0), anchor="mm")
    # cabeçalho + capacete (sobe e desce de leve)
    d.text((78, 72), "PRANCHA DA OBRA", font=fonte(29, True), fill=TINTA)
    d.text((78, 108), "ARA 506 · Construção & Reforma", font=fonte(15), fill=SUAVE)
    capacete(d, 692, 108 - int(6 * (1 - t)))
    # planta cotada (esquerda)
    d.rectangle([78, 142, 362, 330], outline=TINTA, width=6)
    d.line([226, 142, 226, 330], fill=TINTA, width=4)
    d.line([226, 236, 362, 236], fill=TINTA, width=4)
    hachura = Image.new("RGB", (W, H), (247, 243, 227))
    hd = ImageDraw.Draw(hachura)
    for i in range(14):  # hachura do banheiro, recortada na parede
        x = 160 + i * 16
        hd.line([x, 236, x + 94, 142], fill=AZUL, width=1)
    mascara = Image.new("L", (W, H), 0)
    ImageDraw.Draw(mascara).rectangle([229, 145, 359, 233], fill=255)
    img.paste(hachura, (0, 0), mascara)
    d = ImageDraw.Draw(img)
    d.rectangle([78, 142, 362, 330], outline=TINTA, width=6)
    d.line([226, 142, 226, 330], fill=TINTA, width=4)
    d.line([226, 236, 362, 236], fill=TINTA, width=4)
    d.rectangle([84, 148, 220, 172], outline=SUAVE, width=2)  # bancada
    d.ellipse([244, 158, 268, 190], outline=SUAVE, width=2)  # vaso
    d.arc([174, 278, 278, 382], 270, 360, fill=LARANJA, width=2)  # arco da porta
    d.line([230, 330, 230, 280], fill=LARANJA, width=3)  # folha da porta
    d.text((152, 240), "COZINHA", font=fonte(17, True), fill=TINTA, anchor="mm")
    d.text((152, 264), "42 m² piso", font=fonte(12), fill=SUAVE, anchor="mm")
    d.text((294, 206), "BANHEIRO", font=fonte(14, True), fill=TINTA, anchor="mm")
    d.text((294, 282), "SALA", font=fonte(17, True), fill=TINTA, anchor="mm")
    # cotas
    d.line([78, 348, 362, 348], fill=LARANJA, width=2)
    for x in (78, 226, 362):
        d.line([x, 341, x, 355], fill=LARANJA, width=2)
    d.text((152, 360), "4,20 m", font=fonte(13), fill=LARANJA, anchor="ma")
    d.text((294, 360), "3,85 m", font=fonte(13), fill=LARANJA, anchor="ma")
    # etapas (direita): previsto × realizado
    d.text((392, 138), "ETAPAS · previsto × realizado", font=fonte(13, True), fill=TINTA)
    y = 158
    for rotulo, previsto, realizado, pct in ETAPAS:
        d.text((392, y), rotulo, font=fonte(13), fill=TINTA)
        d.text((742, y), f"{pct}%", font=fonte(13, True), fill=TINTA, anchor="ra")
        largura = 350 * previsto / MAIOR
        d.rectangle([392, y + 17, 392 + largura * t, y + 24], fill=AZUL)
        if realizado:
            d.rectangle([392, y + 26, 392 + 350 * realizado / MAIOR * t, y + 33], fill=LARANJA)
        y += 40
    # rodapé de quantitativos
    d.line([78, 392, 742, 392], fill=TINTA, width=2)
    d.text((78, 402), "Previsto R$ 50.774,00 · realizado R$ 14.900,00", font=fonte(15, True), fill=TINTA)
    d.text((78, 424), "Projeção final R$ 49.920,50 · desvio proporcional -R$ 853,50", font=fonte(13), fill=SUAVE)
    # carimbo descendo
    escala = 1.45 - 0.45 * t
    carimbo = Image.new("RGBA", (210, 58), (0, 0, 0, 0))
    cd = ImageDraw.Draw(carimbo)
    cd.rectangle([4, 4, 206, 54], outline=(176, 58, 46, 235), width=4)
    cd.rectangle([11, 11, 199, 47], outline=(176, 58, 46, 235), width=2)
    cd.text((105, 29), "PRANCHA Nº 506", font=fonte(18, True), fill=(176, 58, 46, 235), anchor="mm")
    carimbo = carimbo.resize((int(210 * escala), int(58 * escala)))
    carimbo = carimbo.rotate(-5, expand=True, resample=Image.BICUBIC)
    img.paste(carimbo, (420, 68), carimbo)
    return img


def main():
    os.makedirs(os.path.join(ROOT, "assets"), exist_ok=True)
    cena(1.0).save(os.path.join(ROOT, "assets", "print.png"))
    quadros = [cena(i / 11) for i in range(12)]
    quadros[0].save(os.path.join(ROOT, "assets", "demo.gif"), save_all=True,
                    append_images=quadros[1:], duration=140, loop=0)
    print("assets gerados: print.png, demo.gif (12 quadros)")


if __name__ == "__main__":
    main()
