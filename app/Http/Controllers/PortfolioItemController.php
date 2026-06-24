<?php

namespace App\Http\Controllers;

use App\Models\PortfolioItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PortfolioItemController extends Controller
{
    public function index($type = null)
    {
        $query = PortfolioItem::query();
        
        if ($type) {
            $query->where('type', $type);
        }
        
        return response()->json($query->latest()->get());
    }

    public function store(Request $request)
    {
        // For certificates with Google Drive link, image is optional
        $imageRequired = $request->type === 'certificate' && $request->filled('link') ? 'nullable' : 'required';
        
        $request->validate([
            'title' => 'required|string|max:255',
            'desc' => 'nullable|string',
            'type' => 'required|in:gallery,project,certificate',
            'link' => 'nullable|url',
            'image' => $imageRequired . '|image|max:15360' // 15MB = 15360KB
        ]);

        // For certificates, if link is provided but no image, use link as image
        $imagePath = null;
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('portfolio', 'public');
        } elseif ($request->type === 'certificate' && $request->filled('link')) {
            // Use the Google Drive link as the image path (only for certificates)
            $imagePath = $request->link;
        }

        $item = PortfolioItem::create([
            'title' => $request->title,
            'desc' => $request->desc,
            'type' => $request->type,
            'link' => $request->link,
            'image' => $imagePath
        ]);

        return response()->json($item, 201);
    }

    public function update(Request $request, $id)
    {
        $item = PortfolioItem::findOrFail($id);

        $request->validate([
            'title' => 'required|string|max:255',
            'desc' => 'nullable|string',
            'type' => 'required|in:gallery,project,certificate',
            'link' => 'nullable|url',
            'image' => 'nullable|image|max:15360' // 15MB = 15360KB
        ]);

        if ($request->hasFile('image')) {
            // Only delete old image if it's not a URL (Google Drive link)
            if ($item->image && !filter_var($item->image, FILTER_VALIDATE_URL)) {
                Storage::disk('public')->delete($item->image);
            }
            $imagePath = $request->file('image')->store('portfolio', 'public');
            $item->image = $imagePath;
        } elseif ($request->type === 'certificate' && $request->filled('link') && !$request->hasFile('image')) {
            // If link is provided but no new image, use link as image (only for certificates)
            if ($item->image && !filter_var($item->image, FILTER_VALIDATE_URL)) {
                Storage::disk('public')->delete($item->image);
            }
            $item->image = $request->link;
        }

        $item->title = $request->title;
        $item->desc = $request->desc;
        $item->type = $request->type;
        $item->link = $request->link;
        $item->save();

        return response()->json($item);
    }

    public function destroy($id)
    {
        $item = PortfolioItem::findOrFail($id);
        
        // Only delete image file if it's not a URL (Google Drive link)
        if ($item->image && !filter_var($item->image, FILTER_VALIDATE_URL)) {
            Storage::disk('public')->delete($item->image);
        }
        
        $item->delete();

        return response()->json(['message' => 'Deleted successfully']);
    }
}
