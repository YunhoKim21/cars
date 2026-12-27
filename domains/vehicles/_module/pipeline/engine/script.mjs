// An engine told in values -> the text engine-sim reads (sim.mjs). Pure. Which values: ../../docs/values.md 27-2.
//   script({ cylinders, bank: degrees between the two rows (none: one row), litres, redline, diesel, pipe: m }) -> text      ORDER: which cylinder fires after which
// How a crank is laid out there: a cylinder of a row at A degrees stands at the top when the crank has turned to its pin less (A - A of the first row), and `tdc` is 90 degrees more than A of the first row (read off its own engines: the LS V8, the 2JZ, the EJ25).
export const ORDER = { 1: [1], 2: [1, 2], 3: [1, 3, 2], 4: [1, 3, 4, 2], 5: [1, 2, 4, 5, 3], 6: [1, 5, 3, 6, 2, 4], V6: [1, 2, 3, 4, 5, 6], V8: [1, 8, 7, 2, 6, 5, 4, 3], F4: [1, 3, 2, 4], F6: [1, 6, 2, 4, 3, 5], V10: [1, 6, 5, 10, 2, 7, 3, 8, 4, 9], V12: [1, 12, 5, 8, 3, 10, 6, 7, 2, 11, 4, 9] };
const n = v => { const s = String(+v.toFixed(5)); return /[.e]/.test(s) ? s : s + '.0'; };
export function laid({ cylinders: N, bank = 0 }) {
  const two = bank > 0, key = two ? (bank === 180 && N === 4 ? 'F4' : bank === 180 && N === 6 ? 'F6' : 'V' + N) : N, order = ORDER[key]; if (!order) throw Error(`${two ? 'V' : ''}${N}기통의 점화 순서를 모릅니다. 아는 것: ${Object.keys(ORDER).join(', ')}`);
  const half = N / 2, rowOf = c => !two ? 0 : key === 'V8' || key === 'V6' ? (c + 1) % 2 : c > half ? 1 : 0; // American eights and the usual V6: odd numbers in one row, even ones in the other
  return order.map((c, k) => { const row = rowOf(c), fires = 720 * k / N; return { c, row, fires, pin: (fires + row * bank) % 360 }; });
}
export function script(v) {
  const { cylinders: N, bank = 0, litres, redline, diesel = false } = v, at = laid(v), two = bank > 0, one = litres * 1000 / N, bore = Math.cbrt(one * 1000 * 4 / Math.PI / (diesel ? 1.08 : 1.02)), stroke = one * 1000 / (Math.PI / 4 * bore * bore), k = one / 500, rod = stroke * 1.6, rows = two ? [0, 1] : [0];
  const breath = Math.sqrt(k) * (redline / 6500), flow = 1.0 * k * (redline / 6500), wide = diesel ? 178 : 196 + 18 * (redline - 6000) / 1000, lift = (diesel ? 8.2 : 9.2) * Math.cbrt(k), chamber = one / ((diesel ? 15 : 10.8) - 1) * .82;
  const lobes = (row, sign, name, centre) => at.filter(q => q.row === row).map(q => `        .add_lobe(rot360 ${sign} ${centre} + ${n(q.fires)} * units.deg)`).join('\n');
  return `import "engine_sim.mr"
units units()
constants constants()
impulse_response_library ir_lib()
label rot360(360 * units.deg)

private node wires {
${at.map(q => `    output wire${q.c}: ignition_wire();`).join('\n')}
}

private node head_of {
    input intake_camshaft;
    input exhaust_camshaft;
    input flip_display: false;
    alias output __out: head;
    function intake_flow(50 * units.thou)
    intake_flow
${[0, 58, 103, 156, 214, 249, 268, 280, 284, 286, 288].map((f, i) => `        .add_flow_sample(${n(i * 50)}, ${n(f * flow)})`).join('\n')}
    function exhaust_flow(50 * units.thou)
    exhaust_flow
${[0, 37, 72, 113, 160, 196, 222, 235, 245, 246, 248].map((f, i) => `        .add_flow_sample(${n(i * 50)}, ${n(f * flow)})`).join('\n')}
    generic_cylinder_head head(
        chamber_volume: ${n(chamber)} * units.cc,
        intake_runner_volume: ${n(140 * k)} * units.cc,
        intake_runner_cross_section_area: ${n(12.5 * breath)} * units.cm2,
        exhaust_runner_volume: ${n(50 * k)} * units.cc,
        exhaust_runner_cross_section_area: ${n(9.5 * breath)} * units.cm2,
        intake_port_flow: intake_flow,
        exhaust_port_flow: exhaust_flow,
        valvetrain: standard_valvetrain(intake_camshaft: intake_camshaft, exhaust_camshaft: exhaust_camshaft),
        flip_display: flip_display
    )
}

private node cams {
    input intake_lobe_profile;
    input exhaust_lobe_profile;
    input intake_lobe_center: 112 * units.deg;
    input exhaust_lobe_center: 113 * units.deg;
${rows.map(r => `    output intake_${r}: _intake_${r};\n    output exhaust_${r}: _exhaust_${r};`).join('\n')}
    camshaft_parameters params(advance: 0 * units.deg, base_radius: 17.0 * units.mm)
${rows.map(r => `    camshaft _intake_${r}(params, lobe_profile: intake_lobe_profile)\n    camshaft _exhaust_${r}(params, lobe_profile: exhaust_lobe_profile)`).join('\n')}
${rows.map(r => `    _exhaust_${r}\n${lobes(r, '-', 'exhaust', 'exhaust_lobe_center')}\n    _intake_${r}\n${lobes(r, '+', 'intake', 'intake_lobe_center')}`).join('\n')}
}

private node own_engine {
    alias output __out: engine;
    engine engine(
        name: "own",
        starter_torque: ${n(Math.max(90, 60 * litres * (diesel ? 1.5 : 1)))} * units.lb_ft,
        starter_speed: 300 * units.rpm,
        redline: ${n(redline)} * units.rpm,
        fuel: fuel(max_burning_efficiency: ${diesel ? '0.95' : '0.88'}, max_turbulence_effect: ${diesel ? '4.0' : '3.0'}),
        throttle_gamma: 2.0,
        hf_gain: 0.01,
        noise: 1.0,
        jitter: ${diesel ? '0.35' : '0.25'},
        simulation_frequency: 12000
    )
    wires wires()
    label stroke(${n(stroke)} * units.mm)
    label bore(${n(bore)} * units.mm)
    label rod_length(${n(rod)} * units.mm)
    label compression_height(28.0 * units.mm)
    label crank_mass(${n(9 + 9 * litres / 2 * (diesel ? 1.4 : 1))} * units.kg)
    label flywheel_mass(${n(6 + 2 * litres / 2 + (N < 4 ? 2 : 0))} * units.kg)
    crankshaft c0(
        throw: stroke / 2,
        flywheel_mass: flywheel_mass,
        mass: crank_mass,
        friction_torque: ${n(2.2 * litres)} * units.lb_ft,
        moment_of_inertia: disk_moment_of_inertia(mass: crank_mass, radius: stroke / 2) + disk_moment_of_inertia(mass: flywheel_mass, radius: 14.0 * units.cm) * 2,
        position_x: 0.0,
        position_y: 0.0,
        tdc: ${n(90 - bank / 2)} * units.deg
    )
${at.map(q => `    rod_journal rj${q.c}(angle: ${n(q.pin)} * units.deg)`).join('\n')}
    c0
${at.map(q => `        .add_rod_journal(rj${q.c})`).join('\n')}
    piston_parameters piston_params(mass: ${n(360 * k ** .8 * (diesel ? 1.6 : 1))} * units.g, compression_height: compression_height, wrist_pin_position: 0.0, displacement: 0.0)
    label rod_mass(${n(450 * k ** .8 * (diesel ? 1.5 : 1))} * units.g)
    connecting_rod_parameters cr_params(mass: rod_mass, moment_of_inertia: rod_moment_of_inertia(mass: rod_mass, length: rod_length), center_of_mass: 0.0, length: rod_length)
    intake intake(
        plenum_volume: ${n(litres * .9)} * units.L,
        plenum_cross_section_area: ${n(16 * Math.sqrt(litres))} * units.cm2,
        intake_flow_rate: k_carb(${n(210 * litres * redline / 6500)}),
        runner_flow_rate: k_carb(${n(180 * k * redline / 6500)}),
        runner_length: 14.0 * units.inch,
        idle_flow_rate: k_carb(0.0),
        idle_throttle_plate_position: 0.9965,
        velocity_decay: 0.5
    )
    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(${n(260 * litres * redline / 6500)}),
        primary_tube_length: ${n(10 + 6 * (v.pipe ?? 2))} * units.inch,
        primary_flow_rate: k_carb(${n(190 * k * redline / 6500)}),
        velocity_decay: 1.0
    )
${rows.map(r => `    exhaust_system exhaust${r}(es_params, length: ${n((v.pipe ?? 1.9) * (1 + .04 * r))} * units.m, audio_volume: 0.01, impulse_response: ir_lib.minimal_muffling_02)`).join('\n')}
    cylinder_bank_parameters bank_params(bore: bore, deck_height: stroke / 2 + rod_length + compression_height)
    harmonic_cam_lobe intake_lobe(duration_at_50_thou: ${n(wide + 4)} * units.deg, gamma: 1.1, lift: ${n(lift)} * units.mm, steps: 100)
    harmonic_cam_lobe exhaust_lobe(duration_at_50_thou: ${n(wide)} * units.deg, gamma: 1.1, lift: ${n(lift * .94)} * units.mm, steps: 100)
    cams cams(intake_lobe_profile: intake_lobe, exhaust_lobe_profile: exhaust_lobe)
${rows.map(r => `    cylinder_bank b${r}(bank_params, angle: ${n(-bank / 2 + r * bank)} * units.deg)
    b${r}
${at.filter(q => q.row === r).map(q => `        .add_cylinder(piston: piston(piston_params, blowby: k_28inH2O(${n(.001 + .0004 * (q.c % 3))})), connecting_rod: connecting_rod(cr_params), rod_journal: rj${q.c}, intake: intake, exhaust_system: exhaust${r}, ignition_wire: wires.wire${q.c}, primary_length: ${n(3 + 1.6 * ((q.c * .618) % 1))} * units.inch, sound_attenuation: ${n(.88 + .24 * ((q.c * .618 + .3) % 1))})`).join('\n')}
        .set_cylinder_head(head_of(flip_display: ${r ? 'true' : 'false'}, intake_camshaft: cams.intake_${r}, exhaust_camshaft: cams.exhaust_${r}))`).join('\n')}
    engine
${rows.map(r => `        .add_cylinder_bank(b${r})`).join('\n')}
    engine.add_crankshaft(c0)
    function timing_curve(1000 * units.rpm)
    timing_curve
${(diesel ? [4, 6, 9, 13, 16, 18, 18, 18] : [12, 14, 20, 26, 30, 32, 33, 34, 34, 34]).map((a, i) => `        .add_sample(${n(i * 1000)} * units.rpm, ${n(a)} * units.deg)`).join('\n')}
    ignition_module ignition_module(timing_curve: timing_curve, rev_limit: ${n(redline * 1.12)} * units.rpm, limiter_duration: 0.05)
    ignition_module
${at.map(q => `            .connect_wire(wires.wire${q.c}, ${n(q.fires)} * units.deg)`).join('\n')}
    engine.add_ignition_module(ignition_module)
}
private node own_vehicle { alias output __out: vehicle(mass: 1400 * units.kg, drag_coefficient: 0.3, cross_sectional_area: 2.2 * units.m * 1.0 * units.m, diff_ratio: 3.5, tire_radius: 32.0 * units.cm, rolling_resistance: 200 * units.N); }
private node own_gears { alias output __out: transmission(max_clutch_torque: 300 * units.lb_ft).add_gear(3.5).add_gear(2.0).add_gear(1.3).add_gear(1.0); }
set_engine(own_engine())
set_vehicle(own_vehicle())
set_transmission(own_gears())
`;
}
